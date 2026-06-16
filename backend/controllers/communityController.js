const Group = require('../models/groupModel');

exports.getLeaderboard = (req, res) => {
  res.status(200).json([
    { rank: 1, name: 'Elena R.', xp: 14500, streak: 42, badge: 'Grandmaster' },
    { rank: 2, name: 'David K.', xp: 13200, streak: 28, badge: 'Code Ninja' },
    { rank: 3, name: 'Alex Xu (You)', xp: 12850, streak: 14, badge: 'Rising Star', isCurrentUser: true },
    { rank: 4, name: 'Sarah M.', xp: 11900, streak: 5, badge: 'Scholar' },
    { rank: 5, name: 'James T.', xp: 10500, streak: 12, badge: 'Explorer' }
  ]);
};

global.mockGroupsStore = global.mockGroupsStore || [
  { id: 1, name: 'React Masters', topic: 'Frontend', description: 'Advanced cohort for React 19 and modern bundlers.', privacy: 'public', members: 1240, active: 45, isJoined: true },
  { id: 2, name: 'AI & Machine Learning', topic: 'Data Science', description: 'Exploring neural networks, PyTorch, and deep learning architectures.', privacy: 'public', members: 850, active: 112, isJoined: false },
  { id: 3, name: 'Daily LeetCode Prep', topic: 'Algorithms', description: 'Solve one medium/hard problem every single day together.', privacy: 'public', members: 2100, active: 320, isJoined: true },
  { id: 4, name: 'System Design Patterns', topic: 'Architecture', description: 'Discussing database replication, sharding, and high load system designs.', privacy: 'public', members: 540, active: 18, isJoined: false }
];

exports.getGroups = async (req, res) => {
  try {
    let groups = [];
    try {
      groups = await Group.find();
      if (groups.length === 0) {
        // Seed default groups
        await Group.insertMany(global.mockGroupsStore);
        groups = await Group.find();
      }
    } catch (dbErr) {
      console.warn("⚠️ Database query failed for groups. Querying in-memory store.");
      groups = global.mockGroupsStore;
    }
    res.status(200).json(groups);
  } catch (error) {
    console.error("Error fetching groups:", error);
    res.status(500).json({ success: false, error: 'Server error loading groups.' });
  }
};

exports.joinGroup = async (req, res) => {
  const { id } = req.body;
  try {
    let group = null;
    const mongoose = require('mongoose');

    // 1. Try DB first if connected
    if (process.env.DB_MOCK_ACTIVE !== 'true') {
      try {
        if (mongoose.Types.ObjectId.isValid(id)) {
          group = await Group.findById(id);
        }
        if (!group) {
          // Fallback check by name or numeric id
          group = await Group.findOne({ $or: [{ name: id }, { name: String(id) }] });
        }
      } catch (dbErr) {
        console.warn("⚠️ Database query failed for join group, trying mock fallback.", dbErr.message);
      }
    }

    // 2. If group is found in DB, update it
    if (group) {
      group.isJoined = true;
      group.members = (group.members || 0) + 1;
      group.active = (group.active || 0) + 2;
      await group.save();
      
      const groups = await Group.find();
      return res.status(200).json({ success: true, message: `Joined ${group.name}!`, groups });
    }

    // 3. Fallback to global mockGroupsStore
    const mockGroup = global.mockGroupsStore.find(g => g.id === Number(id) || g._id === id || g.name === id);
    if (mockGroup) {
      mockGroup.isJoined = true;
      mockGroup.members += 1;
      mockGroup.active += 2;
      return res.status(200).json({ success: true, message: `Joined ${mockGroup.name}!`, groups: global.mockGroupsStore });
    }

    res.status(404).json({ success: false, error: 'Group not found' });
  } catch (error) {
    console.error("Error joining group:", error);
    res.status(500).json({ success: false, error: 'Server error joining group.' });
  }
};

exports.createGroup = async (req, res) => {
  const { name, topic, description, privacy } = req.body;
  if (!name || !topic) {
    return res.status(400).json({ success: false, error: 'Name and Topic are required' });
  }

  const newGroupData = {
    name,
    topic,
    description: description || 'Study cohort to collaborate and learn topics together.',
    privacy: privacy || 'public',
    members: 1,
    active: 1,
    isJoined: true
  };

  try {
    let savedGroup;
    try {
      savedGroup = await Group.create(newGroupData);
      global.mockGroupsStore.push(savedGroup);
    } catch (dbErr) {
      console.warn("⚠️ Database group creation failed. Saving in-memory.");
      savedGroup = {
        _id: `mock-gp-${Date.now()}`,
        id: global.mockGroupsStore.length + 1,
        ...newGroupData
      };
      global.mockGroupsStore.push(savedGroup);
    }

    let groups = [];
    try {
      groups = await Group.find();
    } catch (err) {
      groups = global.mockGroupsStore;
    }

    res.status(201).json({ success: true, message: 'Group created successfully!', groups });
  } catch (error) {
    console.error("Error creating group:", error);
    res.status(500).json({ success: false, error: 'Server error creating study group.' });
  }
};
