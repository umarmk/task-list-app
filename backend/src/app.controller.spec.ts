import { Test, TestingModule } from '@nestjs/testing';
import { NotFoundException } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';

describe('AppController', () => {
  let appController: AppController;

  beforeEach(async () => {
    const app: TestingModule = await Test.createTestingModule({
      controllers: [AppController],
      providers: [AppService],
    }).compile();

    appController = app.get<AppController>(AppController);
  });

  describe('tasks', () => {
    it('should return the default task list', () => {
      expect(appController.getTasks()).toEqual([
        { id: 1, title: 'Learn nestjs', completed: false },
        { id: 2, title: 'Build an app', completed: false },
      ]);
    });

    it('should add a new task', () => {
      const response = appController.addTasks('Write tests');

      expect(response).toEqual({
        status: 'Success',
        added: { id: 3, title: 'Write tests', completed: false },
      });
      expect(appController.getTasks()).toEqual([
        { id: 1, title: 'Learn nestjs', completed: false },
        { id: 2, title: 'Build an app', completed: false },
        { id: 3, title: 'Write tests', completed: false },
      ]);
    });

    it('should update a task using PUT', () => {
      const response = appController.updateTask(1, 'Learn NestJS deeply', true);

      expect(response).toEqual({
        status: 'Success',
        updated: { id: 1, title: 'Learn NestJS deeply', completed: true },
      });
      expect(appController.getTasks()[0]).toEqual({
        id: 1,
        title: 'Learn NestJS deeply',
        completed: true,
      });
    });

    it('should patch a task using PATCH', () => {
      const response = appController.patchTask(2, undefined, true);

      expect(response).toEqual({
        status: 'Success',
        patched: { id: 2, title: 'Build an app', completed: true },
      });
      expect(appController.getTasks()[1]).toEqual({
        id: 2,
        title: 'Build an app',
        completed: true,
      });
    });

    it('should delete a task using DELETE', () => {
      const response = appController.deleteTask(1);

      expect(response).toEqual({
        status: 'Success',
        deleted: { id: 1, title: 'Learn nestjs', completed: false },
      });
      expect(appController.getTasks()).toEqual([
        { id: 2, title: 'Build an app', completed: false },
      ]);
    });

    it('should throw not found for missing task id', () => {
      expect(() => appController.updateTask(99, 'No task', false)).toThrow(
        NotFoundException,
      );
      expect(() => appController.patchTask(99, 'No task', false)).toThrow(
        NotFoundException,
      );
      expect(() => appController.deleteTask(99)).toThrow(NotFoundException);
    });
  });
});
