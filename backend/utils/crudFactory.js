/**
 * crudFactory — generates standard list/create/update/delete handlers for
 * simple resources that don't need file uploads (Skill, Experience, Education).
 * Keeps controller code from being duplicated four times over.
 */
export function crudFactory(Model, { sort = { createdAt: -1 } } = {}) {
  return {
    getAll: async (req, res) => {
      const items = await Model.find().sort(sort);
      res.json({ data: items });
    },
    getOne: async (req, res) => {
      const item = await Model.findById(req.params.id);
      if (!item) return res.status(404).json({ message: 'Not found.' });
      res.json({ data: item });
    },
    create: async (req, res) => {
      const item = await Model.create(req.body);
      res.status(201).json({ data: item });
    },
    update: async (req, res) => {
      const item = await Model.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
      if (!item) return res.status(404).json({ message: 'Not found.' });
      res.json({ data: item });
    },
    remove: async (req, res) => {
      const item = await Model.findByIdAndDelete(req.params.id);
      if (!item) return res.status(404).json({ message: 'Not found.' });
      res.json({ message: 'Deleted.' });
    },
  };
}
