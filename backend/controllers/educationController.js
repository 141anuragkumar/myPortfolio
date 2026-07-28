import Education from '../models/Education.js';
import { crudFactory } from '../utils/crudFactory.js';

export default crudFactory(Education, { sort: { createdAt: -1 } });
