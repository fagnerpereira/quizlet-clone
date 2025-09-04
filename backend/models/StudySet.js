const mongoose = require('mongoose');

// Individual flashcard schema
const flashcardSchema = new mongoose.Schema({
  term: {
    type: String,
    required: [true, 'Term is required'],
    trim: true,
    maxlength: [500, 'Term cannot exceed 500 characters']
  },
  
  definition: {
    type: String,
    required: [true, 'Definition is required'],
    trim: true,
    maxlength: [2000, 'Definition cannot exceed 2000 characters']
  },
  
  // Optional multimedia support
  termImage: {
    type: String,
    default: null
  },
  
  definitionImage: {
    type: String,
    default: null
  },
  
  // Learning data
  difficulty: {
    type: Number,
    min: 1,
    max: 5,
    default: 3
  },
  
  // Performance tracking
  correctAnswers: {
    type: Number,
    default: 0
  },
  
  incorrectAnswers: {
    type: Number,
    default: 0
  },
  
  lastStudied: {
    type: Date,
    default: null
  },
  
  // Spaced repetition data
  nextReview: {
    type: Date,
    default: Date.now
  },
  
  interval: {
    type: Number, // days until next review
    default: 1
  },
  
  easeFactor: {
    type: Number,
    default: 2.5
  }
}, {
  timestamps: true
});

// Main study set schema
const studySetSchema = new mongoose.Schema({
  // Basic information
  title: {
    type: String,
    required: [true, 'Title is required'],
    trim: true,
    maxlength: [100, 'Title cannot exceed 100 characters']
  },
  
  description: {
    type: String,
    trim: true,
    maxlength: [500, 'Description cannot exceed 500 characters']
  },
  
  // Creator information
  creator: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  
  // Flashcards
  cards: [flashcardSchema],
  
  // Organization
  subject: {
    type: String,
    trim: true,
    maxlength: [50, 'Subject cannot exceed 50 characters']
  },
  
  tags: [{
    type: String,
    trim: true,
    maxlength: [30, 'Tag cannot exceed 30 characters']
  }],
  
  // Visibility and access
  visibility: {
    type: String,
    enum: ['public', 'private', 'unlisted'],
    default: 'private'
  },
  
  // Collaboration
  collaborators: [{
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },
    role: {
      type: String,
      enum: ['viewer', 'editor', 'admin'],
      default: 'viewer'
    },
    addedAt: {
      type: Date,
      default: Date.now
    }
  }],
  
  // Settings
  settings: {
    shuffleCards: {
      type: Boolean,
      default: false
    },
    showDefinitionFirst: {
      type: Boolean,
      default: false
    },
    caseSensitive: {
      type: Boolean,
      default: false
    },
    allowTypos: {
      type: Boolean,
      default: true
    },
    studyLanguages: {
      term: {
        type: String,
        default: 'en'
      },
      definition: {
        type: String,
        default: 'en'
      }
    }
  },
  
  // Statistics
  stats: {
    studyCount: {
      type: Number,
      default: 0
    },
    favoriteCount: {
      type: Number,
      default: 0
    },
    copyCount: {
      type: Number,
      default: 0
    },
    views: {
      type: Number,
      default: 0
    },
    averageScore: {
      type: Number,
      default: 0
    },
    totalStudyTime: {
      type: Number, // in minutes
      default: 0
    }
  },
  
  // Performance analytics
  difficulty: {
    type: String,
    enum: ['beginner', 'intermediate', 'advanced'],
    default: 'intermediate'
  },
  
  estimatedTime: {
    type: Number, // in minutes
    default: null
  },
  
  // Featured/trending
  isFeatured: {
    type: Boolean,
    default: false
  },
  
  featuredAt: {
    type: Date,
    default: null
  },
  
  // Moderation
  isReported: {
    type: Boolean,
    default: false
  },
  
  reportCount: {
    type: Number,
    default: 0
  },
  
  // Archiving
  isArchived: {
    type: Boolean,
    default: false
  },
  
  archivedAt: {
    type: Date,
    default: null
  }
}, {
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

// Virtual for card count
studySetSchema.virtual('cardCount').get(function() {
  return this.cards.length;
});

// Virtual for completion percentage
studySetSchema.virtual('completionRate').get(function() {
  if (this.cards.length === 0) return 0;
  
  const studiedCards = this.cards.filter(card => 
    card.correctAnswers > 0 || card.incorrectAnswers > 0
  ).length;
  
  return Math.round((studiedCards / this.cards.length) * 100);
});

// Virtual for overall accuracy
studySetSchema.virtual('accuracy').get(function() {
  const totalCorrect = this.cards.reduce((sum, card) => sum + card.correctAnswers, 0);
  const totalIncorrect = this.cards.reduce((sum, card) => sum + card.incorrectAnswers, 0);
  const totalAnswers = totalCorrect + totalIncorrect;
  
  if (totalAnswers === 0) return 0;
  return Math.round((totalCorrect / totalAnswers) * 100);
});

// Virtual for mastered cards count
studySetSchema.virtual('masteredCards').get(function() {
  return this.cards.filter(card => {
    const totalAnswers = card.correctAnswers + card.incorrectAnswers;
    if (totalAnswers < 3) return false; // Need at least 3 attempts
    return (card.correctAnswers / totalAnswers) >= 0.8; // 80% accuracy
  }).length;
});

// Indexes for performance
studySetSchema.index({ creator: 1, createdAt: -1 });
studySetSchema.index({ visibility: 1, createdAt: -1 });
studySetSchema.index({ tags: 1 });
studySetSchema.index({ subject: 1 });
studySetSchema.index({ title: 'text', description: 'text' });
studySetSchema.index({ 'stats.studyCount': -1 });
studySetSchema.index({ 'stats.favoriteCount': -1 });
studySetSchema.index({ isFeatured: 1, featuredAt: -1 });

// Pre-save middleware
studySetSchema.pre('save', function(next) {
  // Update estimated time based on card count
  this.estimatedTime = Math.max(5, Math.ceil(this.cards.length * 0.5));
  
  // Auto-set difficulty based on card count and complexity
  if (this.cards.length <= 10) {
    this.difficulty = 'beginner';
  } else if (this.cards.length <= 30) {
    this.difficulty = 'intermediate';
  } else {
    this.difficulty = 'advanced';
  }
  
  next();
});

// Instance method to add a card
studySetSchema.methods.addCard = function(cardData) {
  this.cards.push(cardData);
  return this.save();
};

// Instance method to remove a card
studySetSchema.methods.removeCard = function(cardId) {
  this.cards.id(cardId).remove();
  return this.save();
};

// Instance method to update card
studySetSchema.methods.updateCard = function(cardId, updateData) {
  const card = this.cards.id(cardId);
  if (!card) throw new Error('Card not found');
  
  Object.assign(card, updateData);
  return this.save();
};

// Instance method to record study session
studySetSchema.methods.recordStudySession = function(sessionData) {
  this.stats.studyCount += 1;
  this.stats.totalStudyTime += sessionData.duration || 0;
  
  // Update card-specific data
  if (sessionData.cardResults) {
    sessionData.cardResults.forEach(result => {
      const card = this.cards.id(result.cardId);
      if (card) {
        if (result.correct) {
          card.correctAnswers += 1;
        } else {
          card.incorrectAnswers += 1;
        }
        card.lastStudied = new Date();
      }
    });
  }
  
  return this.save();
};

// Instance method to check user access
studySetSchema.methods.canUserAccess = function(userId) {
  // Creator has full access
  if (this.creator.toString() === userId.toString()) {
    return { canAccess: true, role: 'creator' };
  }
  
  // Check if public
  if (this.visibility === 'public') {
    return { canAccess: true, role: 'viewer' };
  }
  
  // Check collaborators
  const collaborator = this.collaborators.find(c => 
    c.user.toString() === userId.toString()
  );
  
  if (collaborator) {
    return { canAccess: true, role: collaborator.role };
  }
  
  return { canAccess: false, role: null };
};

// Static method to find public sets
studySetSchema.statics.findPublicSets = function(options = {}) {
  const {
    search = '',
    subject = '',
    tags = [],
    sort = 'createdAt',
    limit = 20,
    skip = 0
  } = options;
  
  let query = { visibility: 'public', isArchived: false };
  
  // Add search functionality
  if (search) {
    query.$text = { $search: search };
  }
  
  if (subject) {
    query.subject = new RegExp(subject, 'i');
  }
  
  if (tags.length > 0) {
    query.tags = { $in: tags };
  }
  
  let sortObj = {};
  switch (sort) {
    case 'popular':
      sortObj = { 'stats.studyCount': -1 };
      break;
    case 'newest':
      sortObj = { createdAt: -1 };
      break;
    case 'oldest':
      sortObj = { createdAt: 1 };
      break;
    case 'mostCards':
      sortObj = { cardCount: -1 };
      break;
    default:
      sortObj = { createdAt: -1 };
  }
  
  return this.find(query)
    .populate('creator', 'username firstName lastName avatar')
    .sort(sortObj)
    .limit(limit)
    .skip(skip);
};

// Static method to get trending sets
studySetSchema.statics.getTrending = function(limit = 10) {
  return this.find({
    visibility: 'public',
    isArchived: false,
    createdAt: { $gte: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000) } // Last 7 days
  })
  .populate('creator', 'username firstName lastName avatar')
  .sort({ 'stats.studyCount': -1, 'stats.favoriteCount': -1 })
  .limit(limit);
};

module.exports = mongoose.model('StudySet', studySetSchema);
