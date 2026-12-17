const { supabase } = require('../_supabase');

module.exports = async (req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'PUT, PATCH, DELETE, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
  if (req.method === 'OPTIONS') return res.status(204).end();

  const { id } = req.query;
  if (!id) return res.status(400).json({ error: 'Parameter id wajib diisi' });

  try {
    if (req.method === 'PUT' || req.method === 'PATCH') {
      const { entry_date, mood, learned, experienced, done, tags } = req.body || {};
      const { data, error } = await supabase
        .from('journal_entries')
        .update({
          entry_date,
          mood,
          learned,
          experienced,
          done,
          tags: Array.isArray(tags) ? tags : [],
          updated_at: new Date().toISOString()
        })
        .eq('id', id)
        .select()
        .single();
      if (error) throw error;
      return res.status(200).json(data);
    }

    if (req.method === 'DELETE') {
      const { error } = await supabase.from('journal_entries').delete().eq('id', id);
      if (error) throw error;
      return res.status(200).json({ deleted: true, id });
    }

    return res.status(405).json({ error: 'Method tidak didukung' });
  } catch (err) {
    return res.status(500).json({ error: err.message || 'Server error' });
  }
};
