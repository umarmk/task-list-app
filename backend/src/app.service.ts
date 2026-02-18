import { Injectable, NotFoundException, Logger } from '@nestjs/common';

type Task = {
  id: number;
  title: string;
  completed: boolean;
};

@Injectable()
export class AppService {
  private readonly logger = new Logger(AppService.name);

  // In-memory storage. Data resets when server restarts.
  private tasks: Task[] = [
    { id: 1, title: 'Learn nestjs', completed: false },
    { id: 2, title: 'Build an app', completed: false },
  ];
  // Simple auto-increment id for new tasks.
  private nextId = 3;

  // Return all tasks.
  getTasks() {
    this.logger.log(`Returning ${this.tasks.length} task(s)`);
    return this.tasks;
  }

  // Create a task with default completed=false.
  addTask(title: string) {
    const added: Task = { id: this.nextId++, title, completed: false };
    this.tasks.push(added);
    this.logger.log(`Created task id=${added.id}`);
    return { status: 'Success', added };
  }

  // Full update (PUT): caller sends complete task fields.
  updateTask(id: number, title: string, completed: boolean) {
    const index = this.findTaskIndex(id);
    this.tasks[index] = { id, title, completed };
    this.logger.log(`Replaced task id=${id}`);
    return { status: 'Success', updated: this.tasks[index] };
  }

  // Partial update (PATCH): update only fields provided in request.
  patchTask(id: number, updates: { title?: string; completed?: boolean }) {
    const index = this.findTaskIndex(id);
    if (updates.title !== undefined) {
      this.tasks[index].title = updates.title;
    }
    if (updates.completed !== undefined) {
      this.tasks[index].completed = updates.completed;
    }

    this.logger.log(`Patched task id=${id}`);
    return { status: 'Success', patched: this.tasks[index] };
  }

  // Delete a task by id.
  deleteTask(id: number) {
    const index = this.findTaskIndex(id);
    const [deleted] = this.tasks.splice(index, 1);
    this.logger.log(`Deleted task id=${id}`);
    return { status: 'Success', deleted };
  }

  // Shared lookup helper. Throws 404 if task doesn't exist.
  private findTaskIndex(id: number) {
    const index = this.tasks.findIndex((task) => task.id === id);
    if (index === -1) {
      throw new NotFoundException(`Task with id ${id} not found`);
    }

    return index;
  }
}
