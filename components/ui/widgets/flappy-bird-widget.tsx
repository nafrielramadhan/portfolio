"use client";

import { useEffect, useState, useRef, useCallback } from "react";
import { Play, RotateCcw } from "lucide-react";

const BOARD_WIDTH = 26;
const BOARD_HEIGHT = 14;
const GRAVITY = 0.35;
const JUMP_FORCE = -1.4;
const PIPE_WIDTH = 3;
const PIPE_GAP = 5;

type Pipe = {
  x: number;
  gapTop: number;
  passed: boolean;
};

export function FlappyBirdWidget() {
  const [birdY, setBirdY] = useState(6);
  const [velocity, setVelocity] = useState(0);
  const [pipes, setPipes] = useState<Pipe[]>([
    { x: 21, gapTop: 4, passed: false },
    { x: 35, gapTop: 7, passed: false },
  ]);
  const [score, setScore] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [gameOver, setGameOver] = useState(false);

  const birdYRef = useRef(birdY);
  birdYRef.current = birdY;
  const velRef = useRef(velocity);
  velRef.current = velocity;
  const pipesRef = useRef(pipes);
  pipesRef.current = pipes;
  const isPlayingRef = useRef(isPlaying);
  isPlayingRef.current = isPlaying;
  const gameOverRef = useRef(gameOver);
  gameOverRef.current = gameOver;

  // Jump / Flap action
  const jump = useCallback(() => {
    if (gameOverRef.current) {
      resetGame();
      return;
    }
    if (!isPlayingRef.current) {
      setIsPlaying(true);
    }
    setVelocity(JUMP_FORCE);
    velRef.current = JUMP_FORCE;
  }, []);

  const resetGame = useCallback(() => {
    setBirdY(6);
    setVelocity(0);
    setPipes([
      { x: 21, gapTop: 4, passed: false },
      { x: 35, gapTop: 7, passed: false },
    ]);
    setScore(0);
    setGameOver(false);
    setIsPlaying(true);
  }, []);

  // Keyboard navigation (Space, ArrowUp, KeyW)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (["Space", "ArrowUp", "KeyW"].includes(e.code)) {
        e.preventDefault();
        jump();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [jump]);

  // Game Loop
  useEffect(() => {
    if (!isPlaying || gameOver) return;

    const gameInterval = setInterval(() => {
      // 1. Update Bird physics
      const newVel = velRef.current + GRAVITY;
      const newY = birdYRef.current + newVel;
      setVelocity(newVel);
      setBirdY(newY);

      // Check boundary collision
      if (newY < 0 || newY >= BOARD_HEIGHT) {
        setGameOver(true);
        setIsPlaying(false);
        return;
      }

      // 2. Update Pipes
      const birdIntY = Math.round(newY);
      const birdX = 7; // Fixed bird horizontal column

      setPipes((prevPipes) => {
        let newScore = score;
        const updated = prevPipes
          .map((pipe) => {
            const nextX = pipe.x - 1;

            // Score increment when passing pipe
            if (!pipe.passed && nextX + PIPE_WIDTH < birdX) {
              newScore += 1;
              setScore(newScore);
              return { ...pipe, x: nextX, passed: true };
            }

            return { ...pipe, x: nextX };
          })
          .filter((pipe) => pipe.x + PIPE_WIDTH >= 0);

        // Spawn new pipe if needed
        const lastPipe = updated[updated.length - 1];
        if (!lastPipe || lastPipe.x <= BOARD_WIDTH - 12) {
          const randomGap = Math.floor(Math.random() * (BOARD_HEIGHT - PIPE_GAP - 2)) + 1;
          updated.push({
            x: BOARD_WIDTH,
            gapTop: randomGap,
            passed: false,
          });
        }

        // Check collision with pipes
        for (const pipe of updated) {
          if (birdX >= pipe.x && birdX < pipe.x + PIPE_WIDTH) {
            if (birdIntY < pipe.gapTop || birdIntY >= pipe.gapTop + PIPE_GAP) {
              setGameOver(true);
              setIsPlaying(false);
              break;
            }
          }
        }

        return updated;
      });
    }, 110);

    return () => clearInterval(gameInterval);
  }, [isPlaying, gameOver, score]);

  // Render ASCII Frame
  const renderAsciiRows = () => {
    const grid: string[][] = Array.from({ length: BOARD_HEIGHT }, () =>
      Array.from({ length: BOARD_WIDTH }, () => " ")
    );

    // Draw Pipes
    pipes.forEach((pipe) => {
      for (let y = 0; y < BOARD_HEIGHT; y++) {
        if (y < pipe.gapTop || y >= pipe.gapTop + PIPE_GAP) {
          for (let px = 0; px < PIPE_WIDTH; px++) {
            const gridX = pipe.x + px;
            if (gridX >= 0 && gridX < BOARD_WIDTH) {
              grid[y][gridX] = "█";
            }
          }
        }
      }
    });

    // Draw Bird
    const birdIntY = Math.min(BOARD_HEIGHT - 1, Math.max(0, Math.round(birdY)));
    const birdX = 7;
    if (grid[birdIntY] && birdX < BOARD_WIDTH) {
      grid[birdIntY][birdX] = velocity < 0 ? "^" : ">";
    }

    return grid.map((row) => `| ${row.join("")} |`).join("\n");
  };

  const border = `+${"-".repeat(BOARD_WIDTH + 2)}+`;

  // Perfectly calculate inner score row to ensure right pipe always aligns
  const leftInfo = `SCORE: ${score}`;
  const rightInfo = gameOver ? "GAME OVER!" : isPlaying ? "FLAP!" : "USE SPACE";
  const spaceCount = Math.max(1, BOARD_WIDTH - leftInfo.length - rightInfo.length);
  const scoreRow = `| ${leftInfo}${" ".repeat(spaceCount)}${rightInfo} |`;

  return (
    <div
      onClick={jump}
      className="relative flex w-fit cursor-pointer flex-col rounded-3xl border border-hairline bg-paper p-4 shadow-[0_1px_2px_rgba(21,23,27,0.04),0_12px_32px_-10px_rgba(21,23,27,0.1)] select-none"
    >
      {/* Widget Header */}
      <div className="flex items-center justify-between px-1">
        <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-ink-faint">
          PLAY FLAPPY BIRD
        </span>
        <button
          onClick={(e) => {
            e.stopPropagation();
            gameOver ? resetGame() : setIsPlaying(!isPlaying);
          }}
          className="flex h-5 w-5 items-center justify-center rounded-md text-ink-muted transition hover:text-ink hover:bg-paper-raised"
          title={isPlaying ? "Pause" : "Play / Restart"}
        >
          {gameOver ? (
            <RotateCcw className="h-3 w-3" />
          ) : (
            <Play className={`h-3 w-3 ${isPlaying ? "fill-signal text-signal" : ""}`} />
          )}
        </button>
      </div>

      {/* Terminal Display Container perfectly snug */}
      <div className="mt-2.5 overflow-hidden rounded-2xl bg-paper-raised/80 p-2.5 font-mono text-[11.5px] leading-[1.15] text-ink">
        <pre className="font-mono inline-block">
          {border}
          {"\n"}
          {scoreRow}
          {"\n"}
          {border}
          {"\n"}
          {renderAsciiRows()}
          {"\n"}
          {border}
        </pre>
      </div>
    </div>
  );
}
