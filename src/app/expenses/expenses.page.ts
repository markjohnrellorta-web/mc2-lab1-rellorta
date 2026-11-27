import { Component, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { DatePipe, DecimalPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { catchError, of } from 'rxjs';
import {
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonList,
  IonListHeader,
  IonItem,
  IonLabel,
  IonInput,
  IonButton,
  IonCheckbox,
  IonText,
} from '@ionic/angular';
import { ExpensesService } from '../services/expenses.service';
import { Expense } from '../models/expense.model';

@Component({
  selector: 'app-expenses',
  templateUrl: './expenses.page.html',
  styleUrls: ['./expenses.page.scss'],
  standalone: true,
  imports: [
    FormsModule,
    DatePipe,
    DecimalPipe,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonList,
    IonListHeader,
    IonItem,
    IonLabel,
    IonInput,
    IonButton,
    IonCheckbox,
    IonText,
  ],
})
export class ExpensesPage {
  private expensesService = inject(ExpensesService);

  title = '';
  amount: number | null = null;
  category = '';
  paid = false;
  errorMsg = signal('');

  expenses = toSignal(
    this.expensesService.listExpenses().pipe(
      catchError((err: Error) => {
        this.errorMsg.set(err.message);
        return of([] as Expense[]);
      }),
    ),
    { initialValue: [] as Expense[] },
  );

  add() {
    const trimmedTitle = this.title.trim();
    if (!trimmedTitle) return;

    this.expensesService
      .addExpense({
        title: trimmedTitle,
        amount: Number(this.amount ?? 0),
        category: this.category.trim(),
        paid: this.paid,
      })
      .catch((err: Error) => this.errorMsg.set(err.message));

    this.title = '';
    this.amount = null;
    this.category = '';
    this.paid = false;
  }

  remove(item: Expense) {
    this.expensesService
      .deleteExpense(item.id)
      .catch((err: Error) => this.errorMsg.set(err.message));
  }
}