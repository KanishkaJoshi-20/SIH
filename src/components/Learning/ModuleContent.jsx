// src/components/Module/ModuleContent.jsx
import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle,
  Play,
  ImageIcon,
  Video,
  FileText,
  ShieldCheck,
  Gift
} from 'lucide-react';
import { useApp, authHeaders } from '../../contexts/AppContext';

export default function ModuleContent() {
  const { state, dispatch, refreshDashboard } = useApp();
  const { selectedModule, language = 'en' } = state;

  const [currentLessonIndex, setCurrentLessonIndex] = useState(0);
  const [localCompleted, setLocalCompleted] = useState(new Set());
  const [comicPageIndex, setComicPageIndex] = useState(0);
  const [videoIndex, setVideoIndex] = useState(0);
  const [showMiniGame, setShowMiniGame] = useState(false);

  // ─── defensive early returns ───────────────────────────────────────────────
  if (!selectedModule) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 p-8">
        <div className="text-center">
          <p className="text-gray-600 mb-4">No module selected — choose a module from the dashboard.</p>
          <button
            onClick={() => dispatch({ type: 'SET_VIEW', payload: 'dashboard' })}
            className="inline-flex items-center px-4 py-2 bg-emerald-600 text-white rounded-lg"
          >
            Back to Modules
          </button>
        </div>
      </div>
    );
  }

  const lessons = selectedModule.lessons || [];
  const currentLesson = lessons[currentLessonIndex];

  if (!currentLesson) {
    return (
      <div className="min-h-screen flex items-center justify-center p-8">
        <p className="text-red-600">Lesson not found. Check module data.</p>
      </div>
    );
  }

  // ─── helpers ───────────────────────────────────────────────────────────────
  const lessonIcon = (type) => {
    switch (type) {
      case 'content': return <BookOpen className="h-4 w-4" />;
      case 'comic':   return <ImageIcon className="h-4 w-4" />;
      case 'video':   return <Video className="h-4 w-4" />;
      case 'notes':   return <FileText className="h-4 w-4" />;
      case 'quiz':    return <ShieldCheck className="h-4 w-4" />;
      default:        return <BookOpen className="h-4 w-4" />;
    }
  };

  const isCompleted = currentLesson.isCompleted || localCompleted.has(currentLesson.id);

  const estimatedReadingTime = useMemo(() => {
    if (!currentLesson.content) return null;
    const txt = currentLesson.content[language];
    if (typeof txt !== 'string') return null;
    return Math.max(1, Math.floor(txt.trim().length / 200));
  }, [currentLesson, language]);

  const comicPages = (() => {
    if (currentLesson.type !== 'comic') return [];
    const raw = currentLesson.content?.[language];
    const dummy = ['/comics/flood-safety-1.png'];
    if (!raw || raw.length === 0) return dummy;
    if (Array.isArray(raw)) return raw;
    if (typeof raw === 'string' && raw.includes('|')) return raw.split('|').map(s => s.trim());
    return [raw];
  })();

  const videoList = (() => {
    const raw = currentLesson.content?.[language];
    if (!raw) return [];
    return Array.isArray(raw) ? raw : [raw];
  })();

  const getEmbedSrc = (url) => {
    if (!url) return '';
    if (url.includes('watch?v=')) return url.replace('watch?v=', 'embed/');
    if (url.includes('youtu.be/')) return url.replace('youtu.be/', 'www.youtube.com/embed/');
    return url;
  };

  const downloadNotes = () => {
    const txt = currentLesson.content?.[language] ?? '';
    const blob = new Blob([txt], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    const fileNameSafe = (currentLesson.title?.[language] ?? 'notes').replace(/\s+/g, '_');
    a.download = `${fileNameSafe}.txt`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  };

  // ─── navigation ────────────────────────────────────────────────────────────
  // ✅ goToLesson is defined BEFORE it is used in JSX
  const goToLesson = (i) => {
    setCurrentLessonIndex(i);
    setComicPageIndex(0);
    setVideoIndex(0);
    setShowMiniGame(false);
  };

  const prevLesson = () => {
    if (currentLessonIndex > 0) setCurrentLessonIndex(prev => prev - 1);
  };

  const nextLesson = () => {
    markCompleted(currentLesson);
    if (currentLessonIndex < lessons.length - 1) setCurrentLessonIndex(prev => prev + 1);
  };

  // ─── mark complete + save to MongoDB ───────────────────────────────────────
  const markCompleted = async (lesson) => {
    if (localCompleted.has(lesson.id) || lesson.isCompleted) return;

    setLocalCompleted(prev => {
      const copy = new Set(prev);
      copy.add(lesson.id);
      return copy;
    });

    try {
      dispatch({ type: 'MARK_LESSON_COMPLETED', payload: { moduleId: selectedModule.id, lessonId: lesson.id } });
    } catch (e) {
      console.warn('Local reducer actions failed:', e);
    }

    const targetModuleId = selectedModule._id || selectedModule.id;
    const targetLessonId = lesson._id || lesson.id;
    const token = localStorage.getItem('token');

    try {
      const response = await fetch(`/api/learning/modules/${targetModuleId}/quiz/submit`, {
        method: 'POST',
        headers: authHeaders(),
        body: JSON.stringify({
          lessonId: targetLessonId,
          pointsEarned: Number(lesson.points || 10),
          score: Number(lesson.points || 10),
        }),
      });

      const contentType = response.headers.get('content-type');
      if (!contentType?.includes('application/json')) {
        const rawText = await response.text();
        console.error(`Non-JSON response (${response.status}):`, rawText.slice(0, 300));
        return;
      }

      const data = await response.json();

      if (!response.ok) {
        console.error('Backend error:', data.message);
        return;
      }

      const updatedPoints = data.data?.updatedPoints;
      if (updatedPoints !== undefined && state.user) {
        const syncedUser = { ...state.user, points: updatedPoints };
        dispatch({ type: 'SET_USER', payload: syncedUser });
        localStorage.setItem('user', JSON.stringify(syncedUser));
      }

      await refreshDashboard();
    } catch (err) {
      console.error('Network error:', err.message);
    }
  };

  // ─── mini-game ─────────────────────────────────────────────────────────────
  function MiniGame() {
    const pairs = [
      ['🏠', 'Go to high ground'],
      ['🔌', 'Turn off electricity'],
      ['🚗', 'Avoid driving through water']
    ];
    const [revealed, setRevealed] = useState(new Set());
    const [completedPairs, setCompletedPairs] = useState(0);

    const handleReveal = (i) => {
      setRevealed(prev => {
        const copy = new Set(prev);
        if (copy.has(i)) copy.delete(i); else copy.add(i);
        return copy;
      });
    };

    return (
      <div className="bg-white p-4 rounded-lg shadow-sm">
        <h4 className="font-semibold mb-2">Quick Mini-Game</h4>
        <div className="grid grid-cols-2 gap-2">
          {pairs.map((p, i) => (
            <button
              key={i}
              onClick={() => { handleReveal(i); if (!revealed.has(i)) setCompletedPairs(c => c + 1); }}
              className={`p-3 rounded-lg border text-left ${revealed.has(i) ? 'bg-emerald-50 border-emerald-200' : 'bg-gray-50'}`}
            >
              <div className="text-lg">{revealed.has(i) ? `${p[0]} — ${p[1]}` : 'Tap to reveal'}</div>
            </button>
          ))}
        </div>
        <p className="text-sm text-gray-500 mt-2">Pairs completed: {completedPairs}/{pairs.length}</p>
        <div className="mt-3">
          <button
            onClick={() => {
              if (completedPairs === pairs.length) {
                try { dispatch({ type: 'ADD_POINTS', payload: { points: 10 } }); } catch {}
                alert('Nice! You earned 10 points 🎉');
              } else {
                alert('Finish all pairs to win points!');
              }
            }}
            className="px-3 py-2 bg-emerald-600 text-white rounded-lg"
          >
            Claim Reward
          </button>
        </div>
      </div>
    );
  }

  // ─── render ────────────────────────────────────────────────────────────────
  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-6xl mx-auto px-4 grid grid-cols-12 gap-6">

        {/* Sidebar */}
        <aside className="col-span-3">
          <div className="sticky top-6 space-y-4">
            <div className="bg-white rounded-xl p-4 shadow-sm">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center space-x-3">
                  <div className="text-3xl">{selectedModule.icon}</div>
                  <div>
                    <div className="font-bold text-gray-900">{selectedModule.title?.[language]}</div>
                    <div className="text-xs text-gray-500">{selectedModule.estimatedTime} min • {selectedModule.lessons.length} lessons</div>
                  </div>
                </div>
                <button
                  onClick={() => {
                    dispatch({ type: 'SET_VIEW', payload: 'dashboard' });
                    dispatch({ type: 'SET_SELECTED_MODULE', payload: null });
                  }}
                  className="text-sm text-gray-500"
                >
                  Close
                </button>
              </div>

              <div className="mt-3 border-t pt-3">
                <div className="text-xs text-gray-500 mb-2">Lessons</div>
                <nav className="space-y-2">
                  {lessons.map((l, i) => (
                    <button
                      key={l.id}
                      onClick={() => goToLesson(i)}
                      className={`w-full flex items-center justify-between p-2 rounded-lg text-left ${i === currentLessonIndex ? 'bg-emerald-50 border border-emerald-200' : 'hover:bg-gray-50'}`}
                    >
                      <div className="flex items-center space-x-2">
                        <div className="p-2 rounded-md bg-white shadow-sm">{lessonIcon(l.type)}</div>
                        <div>
                          <div className="text-sm font-medium text-gray-900">{l.title?.[language]}</div>
                          <div className="text-xs text-gray-400">{l.type}</div>
                        </div>
                      </div>
                      <div className="text-xs text-gray-400">{(l.points ?? 0) + ' pts'}</div>
                    </button>
                  ))}
                </nav>
              </div>
            </div>

            <div className="bg-white p-4 rounded-xl shadow-sm">
              <div className="flex items-center justify-between mb-2">
                <div className="text-sm font-semibold">Play a Mini-Game</div>
                <button onClick={() => setShowMiniGame(s => !s)} className="text-sm text-emerald-600">
                  {showMiniGame ? 'Hide' : 'Play'}
                </button>
              </div>
              {showMiniGame && <MiniGame />}
              {!showMiniGame && <p className="text-xs text-gray-400">Earn small rewards for quick interactions.</p>}
            </div>
          </div>
        </aside>

        {/* Main content */}
        <main className="col-span-9">
          <div className="bg-white rounded-xl p-4 mb-6 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-sm text-gray-500">Lesson {currentLessonIndex + 1} of {lessons.length}</div>
                <div className="text-xl font-semibold">{currentLesson.title?.[language]}</div>
                <div className="text-xs text-gray-400">{currentLesson.type} • {currentLesson.points ?? 0} pts</div>
              </div>
              <div className="w-1/3">
                <div className="text-xs text-gray-400 mb-1">Module Progress</div>
                <div className="w-full bg-gray-200 h-2 rounded-full overflow-hidden">
                  <motion.div
                    className="h-2 rounded-full bg-gradient-to-r from-emerald-500 to-blue-600"
                    initial={{ width: 0 }}
                    animate={{ width: `${((currentLessonIndex + 1) / lessons.length) * 100}%` }}
                    transition={{ duration: 0.6 }}
                  />
                </div>
              </div>
            </div>
          </div>

          <motion.div
            className="bg-white rounded-xl p-6 shadow-lg"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
          >
            <div className="mb-4 flex items-start justify-between">
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-emerald-50 rounded-md inline-flex items-center justify-center">{lessonIcon(currentLesson.type)}</div>
                <div>
                  <div className="text-lg font-semibold">{currentLesson.title?.[language]}</div>
                  <div className="text-xs text-gray-400">{currentLesson.type} • {estimatedReadingTime ? `${estimatedReadingTime} min read` : ''}</div>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                {isCompleted && (
                  <div className="text-green-600 flex items-center space-x-1">
                    <CheckCircle className="h-5 w-5" /><span className="text-sm">Completed</span>
                  </div>
                )}
                <button
                  onClick={() => markCompleted(currentLesson)}
                  className="px-3 py-2 bg-emerald-600 text-white rounded-md text-sm"
                >
                  Mark Complete
                </button>
              </div>
            </div>

            {currentLesson.type === 'content' && (
              <div className="prose max-w-none whitespace-pre-line text-gray-700 mb-6">
                {currentLesson.content?.[language]}
              </div>
            )}

            {currentLesson.type === 'comic' && (
              <div>
                <div className="relative mb-3">
                  <img
                    src={comicPages[comicPageIndex] ?? ''}
                    alt={`comic-page-${comicPageIndex}`}
                    onError={(e) => e.currentTarget.src = '/fallback-comic.png'}
                    className="w-full rounded-lg shadow-md object-contain max-h-[520px]"
                  />
                </div>
                <div className="flex items-center justify-between">
                  <div className="text-sm text-gray-500">{comicPageIndex + 1} / {comicPages.length} pages</div>
                  <div className="flex items-center space-x-2">
                    <button onClick={() => setComicPageIndex(i => Math.max(0, i - 1))} className="px-3 py-2 bg-gray-100 rounded-md">Prev</button>
                    <button onClick={() => setComicPageIndex(i => Math.min(comicPages.length - 1, i + 1))} className="px-3 py-2 bg-gray-100 rounded-md">Next</button>
                  </div>
                </div>
              </div>
            )}

            {currentLesson.type === 'video' && (
              <div>
                <div className="relative w-full pb-[56.25%] mb-3">
                  <iframe
                    src={getEmbedSrc(videoList[videoIndex])}
                    title={`video-${videoIndex}`}
                    className="absolute inset-0 w-full h-full rounded-md shadow-md"
                    allowFullScreen
                  />
                </div>
                {videoList.length > 1 && (
                  <div className="flex gap-2 overflow-x-auto pb-2">
                    {videoList.map((v, i) => (
                      <button
                        key={i}
                        onClick={() => setVideoIndex(i)}
                        className={`px-3 py-1 rounded-md text-sm ${i === videoIndex ? 'bg-emerald-600 text-white' : 'bg-gray-100'}`}
                      >
                        Video {i + 1}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            )}

            {currentLesson.type === 'notes' && (
              <div className="mb-4">
                <div className="prose max-w-none whitespace-pre-line text-gray-700 mb-3">{currentLesson.content?.[language]}</div>
                <div className="flex gap-2">
                  <button onClick={downloadNotes} className="px-3 py-2 bg-blue-600 text-white rounded-md">Download Notes</button>
                  <button onClick={() => navigator.clipboard?.writeText(currentLesson.content?.[language] ?? '')} className="px-3 py-2 bg-gray-100 rounded-md">Copy</button>
                </div>
              </div>
            )}

            {currentLesson.type === 'quiz' && (
              <div className="text-center">
                <div className="text-6xl mb-2">🧠</div>
                <div className="mb-4 text-lg font-semibold">Ready for the quiz?</div>
                <div className="text-sm text-gray-500 mb-4">{currentLesson.questions?.length ?? 0} questions</div>
                <div className="flex justify-center gap-3">
                  <button onClick={() => dispatch({ type: 'SET_VIEW', payload: 'quiz' })} className="px-4 py-2 bg-emerald-600 text-white rounded-md">Start Quiz</button>
                  <button onClick={() => markCompleted(currentLesson)} className="px-4 py-2 bg-gray-100 rounded-md">Mark Complete</button>
                </div>
              </div>
            )}

            <div className="mt-6 flex justify-between items-center">
              <div className="text-sm text-gray-500">{currentLessonIndex + 1} / {lessons.length}</div>
              <div className="flex items-center gap-3">
                <button onClick={prevLesson} disabled={currentLessonIndex === 0} className="px-3 py-2 bg-gray-100 rounded-md flex items-center gap-2">
                  <ArrowLeft className="h-4 w-4" /> Prev
                </button>
                {currentLessonIndex < lessons.length - 1 && currentLesson.type !== 'quiz' && (
                  <button onClick={nextLesson} className="px-4 py-2 bg-emerald-600 text-white rounded-md flex items-center gap-2">
                    Next <ArrowRight className="h-4 w-4" />
                  </button>
                )}
                {currentLessonIndex === lessons.length - 1 && (
                  <button
                    onClick={() => { markCompleted(currentLesson); dispatch({ type: 'SET_VIEW', payload: 'dashboard' }); }}
                    className="px-4 py-2 bg-blue-600 text-white rounded-md"
                  >
                    Finish Module
                  </button>
                )}
              </div>
            </div>
          </motion.div>
        </main>
      </div>
    </div>
  );
}