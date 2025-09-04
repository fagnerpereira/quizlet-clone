const express = require('express');
const router = express.Router();
const { v4: uuidv4 } = require('uuid');

// In-memory storage for demo purposes (replace with your MongoDB later)
let studySets = [
  {
    id: '1',
    title: 'Spanish Vocabulary - Beginner',
    description: 'Basic Spanish words for everyday conversation',
    subject: 'Language',
    tags: ['spanish', 'vocabulary', 'beginner'],
    creator: {
      id: 'user1',
      username: 'john_doe',
      firstName: 'John',
      lastName: 'Doe'
    },
    cards: [
      { id: 'c1', term: 'Hola', definition: 'Hello' },
      { id: 'c2', term: 'Adiós', definition: 'Goodbye' },
      { id: 'c3', term: 'Gracias', definition: 'Thank you' },
      { id: 'c4', term: 'Por favor', definition: 'Please' },
      { id: 'c5', term: 'Lo siento', definition: 'I\'m sorry' },
      { id: 'c6', term: 'De nada', definition: 'You\'re welcome' },
      { id: 'c7', term: 'Agua', definition: 'Water' },
      { id: 'c8', term: 'Comida', definition: 'Food' },
      { id: 'c9', term: 'Casa', definition: 'House' },
      { id: 'c10', term: 'Familia', definition: 'Family' }
    ],
    visibility: 'public',
    stats: {
      studyCount: 145,
      favoriteCount: 23,
      views: 892
    },
    createdAt: new Date('2024-01-15'),
    updatedAt: new Date('2024-01-15')
  },
  {
    id: '2',
    title: 'Biology - Cell Structure',
    description: 'Learn the components and functions of cell structures',
    subject: 'Biology',
    tags: ['biology', 'cells', 'science'],
    creator: {
      id: 'user2',
      username: 'sarah_bio',
      firstName: 'Sarah',
      lastName: 'Johnson'
    },
    cards: [
      { id: 'c11', term: 'Mitochondria', definition: 'The powerhouse of the cell, produces ATP' },
      { id: 'c12', term: 'Nucleus', definition: 'Controls cell activities and contains DNA' },
      { id: 'c13', term: 'Ribosomes', definition: 'Protein synthesis structures' },
      { id: 'c14', term: 'Endoplasmic Reticulum', definition: 'Transport system within the cell' },
      { id: 'c15', term: 'Golgi Apparatus', definition: 'Modifies and packages proteins' },
      { id: 'c16', term: 'Cell Membrane', definition: 'Controls what enters and exits the cell' },
      { id: 'c17', term: 'Cytoplasm', definition: 'Jelly-like substance that fills the cell' },
      { id: 'c18', term: 'Vacuole', definition: 'Storage compartment in cells' }
    ],
    visibility: 'public',
    stats: {
      studyCount: 89,
      favoriteCount: 15,
      views: 567
    },
    createdAt: new Date('2024-01-20'),
    updatedAt: new Date('2024-01-20')
  },
  {
    id: '3',
    title: 'World Capitals',
    description: 'Capital cities of countries around the world',
    subject: 'Geography',
    tags: ['geography', 'capitals', 'countries'],
    creator: {
      id: 'user3',
      username: 'geo_master',
      firstName: 'Mike',
      lastName: 'Chen'
    },
    cards: [
      { id: 'c19', term: 'France', definition: 'Paris' },
      { id: 'c20', term: 'Japan', definition: 'Tokyo' },
      { id: 'c21', term: 'Brazil', definition: 'Brasília' },
      { id: 'c22', term: 'Australia', definition: 'Canberra' },
      { id: 'c23', term: 'Egypt', definition: 'Cairo' },
      { id: 'c24', term: 'Canada', definition: 'Ottawa' },
      { id: 'c25', term: 'India', definition: 'New Delhi' },
      { id: 'c26', term: 'Russia', definition: 'Moscow' },
      { id: 'c27', term: 'South Africa', definition: 'Cape Town' },
      { id: 'c28', term: 'Argentina', definition: 'Buenos Aires' }
    ],
    visibility: 'public',
    stats: {
      studyCount: 234,
      favoriteCount: 45,
      views: 1203
    },
    createdAt: new Date('2024-01-10'),
    updatedAt: new Date('2024-01-10')
  },
  {
    id: '4',
    title: 'JavaScript Fundamentals',
    description: 'Core concepts every JavaScript developer should know',
    subject: 'Programming',
    tags: ['javascript', 'programming', 'web-development'],
    creator: {
      id: 'user4',
      username: 'code_ninja',
      firstName: 'Alex',
      lastName: 'Smith'
    },
    cards: [
      { id: 'c29', term: 'Variable', definition: 'A container that stores data values' },
      { id: 'c30', term: 'Function', definition: 'A block of code that performs a specific task' },
      { id: 'c31', term: 'Array', definition: 'A data structure that stores multiple values' },
      { id: 'c32', term: 'Object', definition: 'A collection of key-value pairs' },
      { id: 'c33', term: 'Loop', definition: 'A programming construct that repeats code' },
      { id: 'c34', term: 'Conditional', definition: 'Code that executes based on a condition' },
      { id: 'c35', term: 'DOM', definition: 'Document Object Model - represents HTML structure' },
      { id: 'c36', term: 'Event', definition: 'An action that occurs in the browser' }
    ],
    visibility: 'public',
    stats: {
      studyCount: 167,
      favoriteCount: 32,
      views: 743
    },
    createdAt: new Date('2024-01-25'),
    updatedAt: new Date('2024-01-25')
  }
];

// GET /api/sets - Get all study sets
router.get('/', (req, res) => {
  const { search, subject, limit = 20, sort = 'newest' } = req.query;
  
  let filteredSets = [...studySets];
  
  // Apply search filter
  if (search) {
    const searchLower = search.toLowerCase();
    filteredSets = filteredSets.filter(set => 
      set.title.toLowerCase().includes(searchLower) ||
      set.description.toLowerCase().includes(searchLower) ||
      set.tags.some(tag => tag.toLowerCase().includes(searchLower))
    );
  }
  
  // Apply subject filter
  if (subject) {
    filteredSets = filteredSets.filter(set => 
      set.subject.toLowerCase() === subject.toLowerCase()
    );
  }
  
  // Apply sorting
  switch (sort) {
    case 'popular':
      filteredSets.sort((a, b) => b.stats.studyCount - a.stats.studyCount);
      break;
    case 'newest':
      filteredSets.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
      break;
    case 'oldest':
      filteredSets.sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt));
      break;
    default:
      filteredSets.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  }
  
  // Apply limit
  const limitNum = parseInt(limit);
  filteredSets = filteredSets.slice(0, limitNum);
  
  res.json({
    success: true,
    data: filteredSets,
    total: filteredSets.length
  });
});

// GET /api/sets/:id - Get a specific study set
router.get('/:id', (req, res) => {
  const set = studySets.find(s => s.id === req.params.id);
  
  if (!set) {
    return res.status(404).json({
      success: false,
      message: 'Study set not found'
    });
  }
  
  // Increment view count
  set.stats.views += 1;
  
  res.json({
    success: true,
    data: set
  });
});

// POST /api/sets - Create a new study set
router.post('/', (req, res) => {
  const { title, description, subject, tags = [], cards = [] } = req.body;
  
  if (!title || !title.trim()) {
    return res.status(400).json({
      success: false,
      message: 'Title is required'
    });
  }
  
  const newSet = {
    id: uuidv4(),
    title: title.trim(),
    description: description?.trim() || '',
    subject: subject?.trim() || 'Other',
    tags: tags.filter(tag => tag.trim()).map(tag => tag.trim().toLowerCase()),
    creator: {
      id: 'demo-user',
      username: 'demo_user',
      firstName: 'Demo',
      lastName: 'User'
    },
    cards: cards.map(card => ({
      id: uuidv4(),
      term: card.term?.trim() || '',
      definition: card.definition?.trim() || ''
    })).filter(card => card.term && card.definition),
    visibility: 'public',
    stats: {
      studyCount: 0,
      favoriteCount: 0,
      views: 0
    },
    createdAt: new Date(),
    updatedAt: new Date()
  };
  
  studySets.push(newSet);
  
  res.status(201).json({
    success: true,
    data: newSet,
    message: 'Study set created successfully'
  });
});

// PUT /api/sets/:id - Update a study set
router.put('/:id', (req, res) => {
  const setIndex = studySets.findIndex(s => s.id === req.params.id);
  
  if (setIndex === -1) {
    return res.status(404).json({
      success: false,
      message: 'Study set not found'
    });
  }
  
  const { title, description, subject, tags = [], cards = [] } = req.body;
  
  if (!title || !title.trim()) {
    return res.status(400).json({
      success: false,
      message: 'Title is required'
    });
  }
  
  const updatedSet = {
    ...studySets[setIndex],
    title: title.trim(),
    description: description?.trim() || '',
    subject: subject?.trim() || 'Other',
    tags: tags.filter(tag => tag.trim()).map(tag => tag.trim().toLowerCase()),
    cards: cards.map(card => ({
      id: card.id || uuidv4(),
      term: card.term?.trim() || '',
      definition: card.definition?.trim() || ''
    })).filter(card => card.term && card.definition),
    updatedAt: new Date()
  };
  
  studySets[setIndex] = updatedSet;
  
  res.json({
    success: true,
    data: updatedSet,
    message: 'Study set updated successfully'
  });
});

// DELETE /api/sets/:id - Delete a study set
router.delete('/:id', (req, res) => {
  const setIndex = studySets.findIndex(s => s.id === req.params.id);
  
  if (setIndex === -1) {
    return res.status(404).json({
      success: false,
      message: 'Study set not found'
    });
  }
  
  studySets.splice(setIndex, 1);
  
  res.json({
    success: true,
    message: 'Study set deleted successfully'
  });
});

// POST /api/sets/:id/study - Record a study session
router.post('/:id/study', (req, res) => {
  const set = studySets.find(s => s.id === req.params.id);
  
  if (!set) {
    return res.status(404).json({
      success: false,
      message: 'Study set not found'
    });
  }
  
  const { mode, score, duration, correct, incorrect } = req.body;
  
  // Update study statistics
  set.stats.studyCount += 1;
  
  // Simple study session tracking (in real app, you'd store this separately)
  const session = {
    id: uuidv4(),
    setId: set.id,
    mode: mode || 'flashcards',
    score: score || 0,
    duration: duration || 0,
    correct: correct || 0,
    incorrect: incorrect || 0,
    completedAt: new Date()
  };
  
  res.json({
    success: true,
    data: session,
    message: 'Study session recorded'
  });
});

module.exports = router;
