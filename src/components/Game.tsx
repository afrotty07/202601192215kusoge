'use client';

import { useState, useEffect, useCallback } from 'react';
import { GAME_SCRIPT, Scene } from '@/lib/gameData';

type GameState = 'title' | 'playing' | 'qte' | 'ending';

export default function Game() {
    const [gameState, setGameState] = useState<GameState>('title');
    const [currentSceneId, setCurrentSceneId] = useState<string>('start');
    const [likability, setLikability] = useState<number>(0);
    const [displayedText, setDisplayedText] = useState<string>('');
    const [isTyping, setIsTyping] = useState<boolean>(false);
    const [isShaking, setIsShaking] = useState<boolean>(false);
    const [qteActive, setQteActive] = useState<boolean>(false);
    const [qtePosition, setQtePosition] = useState({ top: '50%', left: '50%' });

    const currentScene: Scene = GAME_SCRIPT[currentSceneId];

    // Typist effect
    useEffect(() => {
        if (gameState !== 'playing') return;

        let index = 0;
        setDisplayedText('');
        setIsTyping(true);

        const text = currentScene.text;
        const interval = setInterval(() => {
            setDisplayedText((prev) => prev + text[index]);
            index++;
            if (index >= text.length) {
                clearInterval(interval);
                setIsTyping(false);
            }
        }, 40);

        if (currentScene.shake) {
            setIsShaking(true);
            setTimeout(() => setIsShaking(false), 500);
        }

        return () => clearInterval(interval);
    }, [currentScene.id, currentScene.text, currentScene.shake, gameState]);

    const handleChoice = (nextSceneId: string, points: number) => {
        setLikability((prev) => prev + points);
        setCurrentSceneId(nextSceneId);
    };

    const handleQTE = useCallback((success: boolean) => {
        setQteActive(false);
        setGameState('playing');
        if (success) {
            setLikability((prev) => prev + 20);
            setCurrentSceneId(currentScene.nextScene || 'start');
        } else {
            setCurrentSceneId(currentScene.failureScene || 'start');
        }
    }, [currentScene.nextScene, currentScene.failureScene]);

    // QTE Logic
    useEffect(() => {
        if (currentScene.isQTE && !isTyping && gameState === 'playing') {
            setGameState('qte');
            setQteActive(true);
            setQtePosition({
                top: `${20 + Math.random() * 60}%`,
                left: `${20 + Math.random() * 60}%`
            });

            const timer = setTimeout(() => {
                if (qteActive) handleQTE(false);
            }, 1500); // 1.5 seconds for QTE

            return () => clearTimeout(timer);
        }
    }, [currentScene.isQTE, currentScene.nextScene, currentScene.failureScene, isTyping, gameState, qteActive, handleQTE]);

    const handleNext = () => {
        if (gameState !== 'playing') return;
        if (isTyping) {
            setDisplayedText(currentScene.text);
            setIsTyping(false);
            return;
        }

        if (currentScene.choices || currentScene.isQTE) return;

        if (currentScene.nextScene) {
            setCurrentSceneId(currentScene.nextScene);
        }
    };

    if (gameState === 'title') {
        return (
            <div className="title-screen">
                <h1 className="title-logo">銘治☆乙女<br />〜鹿鳴館の筆あそび〜</h1>
                <button
                    className="start-button"
                    onClick={() => setGameState('playing')}
                >
                    物語を始める
                </button>
            </div>
        );
    }

    return (
        <div
            className={`game-container ${isShaking ? 'shake' : ''}`}
            style={{ backgroundImage: `url(${currentScene.backgroundImage})` }}
            onClick={handleNext}
        >
            <div className="stats-ui">
                明治の淑女ポイント: {likability}
            </div>

            {currentScene.characterImage && (
                <div className={`character-container ${!isTyping ? 'character-fade-in' : ''}`}>
                    <img src={currentScene.characterImage} alt={currentScene.speaker} className="character-image" />
                </div>
            )}

            <div className="message-box">
                {currentScene.speaker !== 'システム' && (
                    <div className="speaker-name">{currentScene.speaker}</div>
                )}
                <div className="message-text">
                    {displayedText}
                </div>

                {!isTyping && currentScene.choices && (
                    <div className="choices-container">
                        {currentScene.choices.map((choice, idx) => (
                            <button
                                key={idx}
                                className="choice-button"
                                onClick={(e) => {
                                    e.stopPropagation();
                                    handleChoice(choice.nextScene, choice.points);
                                }}
                            >
                                {choice.text}
                            </button>
                        ))}
                    </div>
                )}

                {gameState === 'qte' && qteActive && (
                    <button
                        className="qte-button"
                        style={{
                            position: 'fixed',
                            top: qtePosition.top,
                            left: qtePosition.left,
                            padding: '20px 40px',
                            background: 'var(--accent-gold)',
                            color: 'var(--accent-crimson)',
                            border: '4px solid var(--accent-crimson)',
                            borderRadius: '50%',
                            fontSize: '2rem',
                            fontWeight: 'bold',
                            cursor: 'pointer',
                            zIndex: 1000,
                            animation: 'shake 0.2s infinite'
                        }}
                        onClick={(e) => {
                            e.stopPropagation();
                            handleQTE(true);
                        }}
                    >
                        筆！
                    </button>
                )}
            </div>
        </div>
    );
}
