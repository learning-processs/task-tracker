import express from 'express';
import { getTasks , getTaskById, createTask, updateTask, deleteTask} from '../controllers/taskController.js';

const taskRouter = express.Router();

taskRouter.route('/').get(getTasks).post(createTask);
taskRouter.route('/:id').get(getTaskById).put(updateTask).delete(deleteTask);

export default taskRouter;