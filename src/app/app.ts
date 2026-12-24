import { DatePipe, formatDate } from '@angular/common';
import { httpResource } from '@angular/common/http';
import { Component } from '@angular/core';

interface Issue {
  id: number;
  issue: string;
  store_date: string;
  image: string | null;
}

@Component({
  imports: [DatePipe],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  // shortcut: first page of results only, follow the response's `next` link if a week outgrows it
  protected readonly comics = httpResource<{ results: Issue[] }>(() => {
    const today = new Date();
    const weekAgo = new Date(today);
    weekAgo.setDate(today.getDate() - 6);
    return {
      url: '/api/issue/',
      params: {
        store_date_range_after: formatDate(weekAgo, 'yyyy-MM-dd', 'en-US'),
        store_date_range_before: formatDate(today, 'yyyy-MM-dd', 'en-US'),
      },
    };
  });
}
