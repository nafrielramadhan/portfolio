"use client";

import { useEffect, useState, useRef, useCallback } from "react";
import { Play, RotateCcw } from "lucide-react";

type Point = { x: number; y: number };
type Direction = "UP" | "DOWN" | "LEFT" | "RIGHT";

const GRID_WIDTH = 28;
const GRID_HEIGHT = 8;

export function SnakeGameWidget() {
  const [snake, setSnake] = useState<Point[]>([
    { x: 14, y: 4 },
    { x: 13, y: 4 },
    { x: 12, y: 4 },
  ]);
  const [food, setFood] = useState<Point>({ x: 20, y: 4 });
  const [direction, setDirection] = useState<Direction>("RIGHT");
  const [score, setScore] = useState(0);
  const [level, setLevel] = useState(1);
  const [isPlaying, setIsPlaying] = useState(false);
  const [gameOver, setGameOver] = useState(false);
  const dirRef = useRef<Direction>("RIGHT");
  dirRef.current = direction;

  const resetGame = useCallback(() => {
    setSnake([
      { x: 14, y: 4 },
      { x: 13, y: 4 },
      { x: 12, y: 4 },
    ]);
    setFood({ x: 20, y: 4 });
    setDirection("RIGHT");
    setScore(0);
    setLevel(1);
    setGameOver(false);
    setIsPlaying(true);
  }, []);

  const changeDirection = useCallback((newDir: Direction) => {
    const current = dirRef.current;
    if (newDir === "UP" && current !== "DOWN") setDirection("UP");
    if (newDir === "DOWN" && current !== "UP") setDirection("DOWN");
    if (newDir === "LEFT" && current !== "RIGHT") setDirection("LEFT");
    if (newDir === "RIGHT" && current !== "LEFT") setDirection("RIGHT");
    setIsPlaying(true);
  }, []);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (["ArrowUp", "KeyW"].includes(e.code)) {
        e.preventDefault();
        changeDirection("UP");
      } else if (["ArrowDown", "KeyS"].includes(e.code)) {
        e.preventDefault();
        changeDirection("DOWN");
      } else if (["ArrowLeft", "KeyA"].includes(e.code)) {
        e.preventDefault();
        changeDirection("LEFT");
      } else if (["ArrowRight", "KeyD"].includes(e.code)) {
        e.preventDefault();
        changeDirection("RIGHT");
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [changeDirection]);

  // Game loop
  useEffect(() => {
    if (!isPlaying || gameOver) return;

    const timer = setInterval(() => {
      setSnake((prevSnake) => {
        const head = { ...prevSnake[0] };
        const dir = dirRef.current;

        if (dir === "UP") head.y -= 1;
        if (dir === "DOWN") head.y += 1;
        if (dir === "LEFT") head.x -= 1;
        if (dir === "RIGHT") head.x += 1;

        // Wrap around boundaries
        if (head.x < 0) head.x = GRID_WIDTH - 1;
        if (head.x >= GRID_WIDTH) head.x = 0;
        if (head.y < 0) head.y = GRID_HEIGHT - 1;
        if (head.y >= GRID_HEIGHT) head.y = 0;

        // Check self collision
        if (prevSnake.some((segment) => segment.x === head.x && segment.y === head.y)) {
          setGameOver(true);
          return prevSnake;
        }

        const newSnake = [head, ...prevSnake];

        // Check food collision
        if (head.x === food.x && head.y === food.y) {
          setScore((s) => {
            const nextScore = s + 10;
            if (nextScore % 50 === 0) setLevel((l) => l + 1);
            return nextScore;
          });
          // Random new food
          setFood({
            x: Math.floor(Math.random() * GRID_WIDTH),
            y: Math.floor(Math.random() * GRID_HEIGHT),
          });
        } else {
          newSnake.pop();
        }

        return newSnake;
      });
    }, Math.max(90, 180 - level * 15));

    return () => clearInterval(timer);
  }, [isPlaying, gameOver, food, level]);

  // Build ASCII board
  const renderBoard = () => {
    const grid: string[][] = Array.from({ length: GRID_HEIGHT }, () =>
      Array.from({ length: GRID_WIDTH }, () => " ")
    );

    // Render food
    if (food.y >= 0 && food.y < GRID_HEIGHT && food.x >= 0 && food.x < GRID_WIDTH) {
      grid[food.y][food.x] = "@";
    }

    // Render snake
    snake.forEach((pt, idx) => {
      if (pt.y >= 0 && pt.y < GRID_HEIGHT && pt.x >= 0 && pt.x < GRID_WIDTH) {
        grid[pt.y][pt.x] = idx === 0 ? "O" : "#";
      }
    });

    return grid.map((row) => `| ${row.join("")} |`).join("\n");
  };

  const topBorder = `+${"-".repeat(GRID_WIDTH + 2)}+`;
  const divider = `+${"-".repeat(GRID_WIDTH + 2)}+`;

  return (
    <div className="relative flex w-[360px] flex-col rounded-2xl border border-hairline bg-paper p-4 shadow-[0_1px_2px_rgba(21,23,27,0.04),0_8px_24px_-8px_rgba(21,23,27,0.08)]">
      <div className="flex items-center justify-between">
        <span className="font-mono text-[10px] uppercase tracking-widest text-ink-faint">
          PLAY SNAKE GAME
        </span>
        <button
          onClick={gameOver ? resetGame : () => setIsPlaying(!isPlaying)}
          className="flex h-5 w-5 items-center justify-center rounded text-ink-muted transition hover:text-ink"
          title={isPlaying ? "Pause" : "Play"}
        >
          {gameOver ? (
            <RotateCcw className="h-3 w-3" />
          ) : (
            <Play className={`h-3 w-3 ${isPlaying ? "fill-signal text-signal" : ""}`} />
          )}
        </button>
      </div>

      <div className="mt-2.5 overflow-hidden rounded-lg bg-paper-raised/80 p-2 font-mono text-[11px] leading-[1.15] text-ink select-none">
        <pre className="font-mono">
          {topBorder}
          {"\n"}
          {`| Score: ${String(score).padEnd(3)} | Level: ${String(level).padEnd(2)} ${
            gameOver ? "GAME OVER! " : "Use Arrow  "
          }|`}
          {"\n"}
          {divider}
          {"\n"}
          {renderBoard()}
          {"\n"}
          {topBorder}
        </pre>
      </div>

      {/* Floating Interactive D-Pad Controller */}
      <div className="absolute -bottom-5 -right-5 z-20 flex h-24 w-24 items-center justify-center rounded-full border border-hairline/80 bg-paper/95 p-1 shadow-[0_8px_30px_rgb(0,0,0,0.12)] backdrop-blur-md">
        <div className="relative flex h-full w-full items-center justify-center rounded-full bg-paper-raised/70">
          {/* UP */}
          <button
            onClick={() => changeDirection("UP")}
            aria-label="Up"
            className="absolute top-1 flex h-6 w-7 items-center justify-center text-[10px] text-ink-muted transition active:scale-95 active:text-signal"
          >
            ▲
          </button>
          {/* DOWN */}
          <button
            onClick={() => changeDirection("DOWN")}
            aria-label="Down"
            className="absolute bottom-1 flex h-6 w-7 items-center justify-center text-[10px] text-ink-muted transition active:scale-95 active:text-signal"
          >
            ▼
          </button>
          {/* LEFT */}
          <button
            onClick={() => changeDirection("LEFT")}
            aria-label="Left"
            className="absolute left-1 flex h-7 w-6 items-center justify-center text-[10px] text-ink-muted transition active:scale-95 active:text-signal"
          >
            ◀
          </button>
          {/* RIGHT */}
          <button
            onClick={() => changeDirection("RIGHT")}
            aria-label="Right"
            className="absolute right-1 flex h-7 w-6 items-center justify-center text-[10px] text-ink-muted transition active:scale-95 active:text-signal"
          >
            ▶
          </button>
          {/* Center Knob */}
          <div
            onClick={gameOver ? resetGame : () => setIsPlaying(!isPlaying)}
            className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-full bg-paper border border-hairline shadow-sm transition active:scale-90"
          >
            <div className="h-2.5 w-2.5 rounded-full bg-ink-faint" />
          </div>
        </div>
      </div>
    </div>
  );
}
