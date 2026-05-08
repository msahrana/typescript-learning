/** oop - abstraction */
// 1. idea >> aage pabo
// 2. implementation >> pore krbo

/*
   1. interface use kore
   2. abstract class use kore
*/

// 1. idea
abstract class MediaPlayer {
    abstract play(): void;
    abstract pause(): void;
    abstract stop(): void;
}

// 2. implementation
class RanaPlayer extends MediaPlayer {
    play() {
        console.log(`Playing music...`);
    }
    pause(): void {
        console.log('Music is paused !');
    }
    stop(): void {
        console.log('Music is stopped !');
    }
}

const ranaPlayer1 = new RanaPlayer();
ranaPlayer1.play();
ranaPlayer1.pause();
ranaPlayer1.stop();
