import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {

  imageList: string[] = [
    "https://plus.unsplash.com/premium_photo-1667030474693-6d0632f97029?fm=jpg&q=60&w=3000",
    "https://cdn.britannica.com/70/234870-050-D4D024BB/Orange-colored-cat-yawns-displaying-teeth.jpg",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQcuQIamzJ97kB7d-skyhb-ssb5TvnPSUY6rA&s",
    "https://upload.wikimedia.org/wikipedia/commons/thumb/1/12/Tabby_cat_with_visible_nictitating_membrane.jpg/250px-Tabby_cat_with_visible_nictitating_membrane.jpg"
  ];

  index: number = 0;

  constructor() {
    setInterval(() => {
      this.next();
    }, 3000);
  }

  next() {
    this.index = (this.index + 1) % this.imageList.length;
  }

  prev() {
    this.index = (this.index - 1 + this.imageList.length) % this.imageList.length;
  }

  isGreen: boolean = false;
  isTextGreen: boolean = false;

  toggleColors() {
    this.isGreen = !this.isGreen;
    this.isTextGreen = !this.isTextGreen;
  }
}
