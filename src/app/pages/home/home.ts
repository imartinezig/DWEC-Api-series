import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SeriesService, Serie } from '../../services/series';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class HomeComponent implements OnInit {
  series: Serie[] = [];
  loading = false;
  error = '';

  constructor(private seriesService: SeriesService) {}

  ngOnInit(): void {
    this.loading = true;

    this.seriesService.getAll().subscribe({
      next: (resp: any) => {
        const data = resp?.results ?? resp?.data ?? resp;

        this.series = data.map((item: any) => ({
          id: item.id,
          titulo: item.title,
          directora: item.channel,
          puntuacion: item.rating,
        }));

        this.loading = false;
      },
      error: () => {
        this.error = 'Error cargando series';
        this.loading = false;
      },
    });
  }
}
