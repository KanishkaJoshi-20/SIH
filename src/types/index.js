/**
 * @typedef {Object} User
 * @property {string} id
 * @property {string} name
 * @property {string} email
 * @property {'student' | 'teacher' | 'public'} role
 * @property {string} [institution]
 * @property {string} [grade]
 * @property {'en' | 'hi'} language
 * @property {string} [avatar]
 * @property {string} joinDate
 */

/**
 * @typedef {Object} UserProgress
 * @property {string} userId
 * @property {number} totalPoints
 * @property {number} streak
 * @property {number} level
 * @property {string[]} completedModules
 * @property {Badge[]} badges
 * @property {string} lastActive
 */

/**
 * @typedef {Object} Module
 * @property {string} id
 * @property {{ en: string, hi: string }} title
 * @property {{ en: string, hi: string }} description
 * @property {string} icon
 * @property {'beginner' | 'intermediate' | 'advanced'} difficulty
 * @property {number} estimatedTime
 * @property {Lesson[]} lessons
 * @property {string[]} prerequisiteModules
 * @property {boolean} isLocked
 * @property {'flood' | 'earthquake' | 'fire' | 'cyclone' | 'general'} category
 */

/**
 * @typedef {Object} Lesson
 * @property {string} id
 * @property {string} moduleId
 * @property {{ en: string, hi: string }} title
 * @property {{ en: string, hi: string }} content
 * @property {'content' | 'quiz' | 'simulation'} type
 * @property {number} points
 * @property {Question[]} [questions]
 * @property {boolean} isCompleted
 */

/**
 * @typedef {Object} Question
 * @property {string} id
 * @property {{ en: string, hi: string }} question
 * @property {{ en: string[], hi: string[] }} options
 * @property {number} correctAnswer
 * @property {{ en: string, hi: string }} explanation
 * @property {number} points
 */

/**
 * @typedef {Object} Badge
 * @property {string} id
 * @property {{ en: string, hi: string }} title
 * @property {{ en: string, hi: string }} description
 * @property {string} icon
 * @property {'common' | 'rare' | 'epic' | 'legendary'} rarity
 * @property {string} unlockedAt
 */

/**
 * @typedef {Object} LeaderboardEntry
 * @property {string} userId
 * @property {string} name
 * @property {string} institution
 * @property {number} points
 * @property {number} streak
 * @property {number} rank
 * @property {string} [avatar]
 */

/**
 * @typedef {Object} Assignment
 * @property {string} id
 * @property {string} teacherId
 * @property {string} title
 * @property {string} description
 * @property {string[]} moduleIds
 * @property {string} dueDate
 * @property {string[]} assignedTo
 * @property {string} createdAt
 */ 