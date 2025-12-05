import { Component } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { CdkDragDrop, transferArrayItem, moveItemInArray } from '@angular/cdk/drag-drop';
import { BoardService, ColumnKey } from '../../services/board.service';
import { AddTaskModalComponent } from '../add-task-modal/add-task-modal.component';
import { Task } from '../../models/task.model';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-board',
  templateUrl: './board.component.html',
  styleUrls: ['./board.component.scss']
})
export class BoardComponent {
  columns: { key: ColumnKey, label: string, tasks: Task[] }[] = [];

  constructor(
    public boardService: BoardService,
    private dialog: MatDialog,
    public auth: AuthService
  ) {
    this.loadColumns();
  }

  loadColumns() {
    this.columns = [
      { key: 'todo', label: 'To Do', tasks: this.boardService.board.todo },
      { key: 'inprogress', label: 'In Progress', tasks: this.boardService.board.inprogress },
      { key: 'needreview', label: 'Need Review', tasks: this.boardService.board.needreview },
      { key: 'completed', label: 'Completed', tasks: this.boardService.board.completed }
    ];
  }

  openAdd(columnKey?: ColumnKey) {
    const dialogRef = this.dialog.open(AddTaskModalComponent, {
      width: '420px',
      data: { column: columnKey }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        const task: Task = {
          id: result.id,
          title: result.title,
          description: result.description,
          createdAt: Date.now()
        };
        this.boardService.addTask(result.column, task);
        this.loadColumns();
      }
    });
  }

  drop(event: CdkDragDrop<Task[]>, columnKey: ColumnKey) {
    if (event.previousContainer === event.container) {
      moveItemInArray(event.container.data, event.previousIndex, event.currentIndex);
    } else {
      transferArrayItem(event.previousContainer.data, event.container.data, event.previousIndex, event.currentIndex);
    }
    this.boardService.save();
    this.loadColumns();
  }

  logout() {
    this.auth.logout();
  }
}
