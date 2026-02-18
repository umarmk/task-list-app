import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Put,
  Logger,
} from '@nestjs/common';
import { AppService } from './app.service';

// All routes in this controller start with /tasks.
@Controller('tasks') // http://localhost:3000/tasks
export class AppController {
  // Nest injects AppService so controller can delegate business logic.
  constructor(private readonly appService: AppService) {}
  private readonly logger = new Logger(AppController.name);

  // GET /tasks -> return all tasks.
  @Get()
  getTasks() {
    this.logger.log('GET /tasks received');
    return this.appService.getTasks();
  }

  // POST /tasks with body { title } -> create a new task.
  @Post()
  addTasks(@Body('title') title: string) {
    this.logger.log(`POST /tasks received with title="${title}"`);
    return this.appService.addTask(title);
  }

  // PUT /tasks/:id with body { title, completed } -> replace task fields.
  @Put(':id')
  updateTask(
    @Param('id', ParseIntPipe) id: number,
    @Body('title') title: string,
    @Body('completed') completed: boolean,
  ) {
    this.logger.log(`PUT /tasks/${id} received`);
    return this.appService.updateTask(id, title, completed);
  }

  // PATCH /tasks/:id with body { title? completed? } -> partial update.
  @Patch(':id')
  patchTask(
    @Param('id', ParseIntPipe) id: number,
    @Body('title') title?: string,
    @Body('completed') completed?: boolean,
  ) {
    this.logger.log(`PATCH /tasks/${id} received`);
    return this.appService.patchTask(id, { title, completed });
  }

  // DELETE /tasks/:id -> remove one task by id.
  @Delete(':id')
  deleteTask(@Param('id', ParseIntPipe) id: number) {
    this.logger.log(`DELETE /tasks/${id} received`);
    return this.appService.deleteTask(id);
  }

}
