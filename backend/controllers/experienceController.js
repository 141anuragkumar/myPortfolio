import Experience from '../models/Experience.js';
import { crudFactory } from '../utils/crudFactory.js';

export default crudFactory(Experience, { sort: { createdAt: -1 } });
