import { Component } from '@angular/core';
import { Iplayer } from './pipe/pipeInteface';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  title = 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Unde dolorum at eos placeat quam velit aut maiores ab pariatur deserunt quaerat, provident dicta aspernatur mollitia asperiores impedit harum magni dolorem';

  
  playersArr: Iplayer[] = [
    {
      id: 1,
      playerName: "Virat Kohli",
      age: 36,
      country: "India",
      team: "RCB",
      netWorth: 120
    },
    {
      id: 2,
      playerName: "Rohit Sharma",
      age: 38,
      country: "India",
      team: "MI",
      netWorth: 230
    },
    {
      id: 3,
      playerName: "MS Dhoni",
      age: 44,
      country: "India",
      team: "CSK",
      netWorth: 100
    },
    {
      id: 4,
      playerName: "Hardik Pandya",
      age: 32,
      country: "India",
      team: "MI",
      netWorth: 140
    },
    {
      id: 5,
      playerName: "Jasprit Bumrah",
      age: 32,
      country: "India",
      team: "MI",
      netWorth: 170
    }
  ];
}
