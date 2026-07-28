import Skill from '../models/Skill.js';
import { crudFactory } from '../utils/crudFactory.js';

export default crudFactory(Skill, { sort: { category: 1, level: -1 } });
