import { Injectable } from '@angular/core';
import { Task } from '../models/task.model';

export type ColumnKey = 'todo' | 'inprogress' | 'needreview' | 'completed';

@Injectable({ providedIn: 'root' })
export class BoardService {
  private readonly STORAGE_KEY = 'jira_mini_board_v1';

  board: Record<ColumnKey, Task[]> = {
    todo: [],
    inprogress: [],
    needreview: [],
    completed: []
  };

  constructor() {
    this.load();
  }

  private load() {
    const raw = localStorage.getItem(this.STORAGE_KEY);
    if (raw) {
      this.board = JSON.parse(raw);
    } else {
      this.board.todo = [
        { id: 'T-100', title: 'Layouts usability test', description: 'Initial sample task' },
        { id: 'T-101', title: 'SWAT UI exploration', description: 'Sample task' }
      ];
      this.save();
    }
  }

  save() {
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(this.board));
  }

  addTask(column: ColumnKey, task: Task) {
    this.board[column].unshift(task);
    this.save();
  }

  moveTask(prevCol: ColumnKey, currCol: ColumnKey, prevIndex: number, currIndex: number) {
    const [moved] = this.board[prevCol].splice(prevIndex, 1);
    this.board[currCol].splice(currIndex, 0, moved);
    this.save();
  }
}
