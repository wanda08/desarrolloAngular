import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-user-form',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './user-form.html',
  styleUrls: ['./user-form.css']
})
export class UserFormComponent {

  @Input() user: any = {
  first_name: '',
  last_name: '',
  email: ''
};

@Input() editMode = false;

  @Output() save = new EventEmitter<any>();

  onSubmit() {
    this.save.emit(this.user);
  }
}
