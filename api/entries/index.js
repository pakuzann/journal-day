const { supabase } = require('../_supabase');

module.exports = async (req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
  if (req.method === 'OPTIONS') return res.status(204).end();

  try {
    if (req.method === 'GET') {
      const { data, error } = await supabase
        .from('journal_entries')
        .select('*')
        .order('entry_date', { ascending: false })
        .order('created_at', { ascending: false });
      if (error) throw error;
      return res.status(200).json(data);
    }

    if (req.method === 'POST') {
      const { entry_date, mood, learned, experienced, done, tags } = req.body || {};
      const { data, error } = await supabase
        .from('journal_entries')
        .insert([{
          entry_date: entry_date || new Date().toISOString().slice(0, 10),
          mood: mood || 'produktif',
          learned: learned || '',
          experienced: experienced || '',
          done: done || '',
          tags: Array.isArray(tags) ? tags : []
        }])
        .select()
        .single();
      if (error) throw error;
      return res.status(201).json(data);
    }

    return res.status(405).json({ error: 'Method tidak didukung' });
  } catch (err) {
    return res.status(500).json({ error: err.message || 'Server error' });
  }
};
