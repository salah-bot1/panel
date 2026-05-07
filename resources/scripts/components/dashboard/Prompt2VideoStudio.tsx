import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Copy, Download, Heart, Play, Search, Sparkles, Trash2, Wand2 } from 'react-feather';

type TabKey =
    | 'home'
    | 'generator'
    | 'prompt-builder'
    | 'library'
    | 'templates'
    | 'pricing'
    | 'settings'
    | 'auth'
    | 'admin';

const resolutions = ['720p', '1080p', '2K', '4K'];
const durations = ['5s', '10s', '15s', '30s', '60s'];
const aspectRatios = ['16:9', '9:16', '1:1', '4:5'];
const fpsOptions = ['24fps', '30fps', '60fps'];
const cameraMovements = [
    'Static',
    'Zoom in',
    'Zoom out',
    'Pan left',
    'Pan right',
    'Drone shot',
    'Handheld camera',
    'Cinematic tracking shot',
];
const lightings = ['Natural light', 'Neon', 'Dark cinematic', 'Golden hour', 'Studio light', 'Cyberpunk light'];
const styles = [
    'Realistic',
    'Cinematic',
    'Anime',
    '3D animation',
    'Pixar-like',
    'Cyberpunk',
    'Fantasy',
    'Horror',
    'Documentary',
    'Product video',
    'Gaming trailer',
    'Music video',
    'One Piece anime inspired',
];

const Prompt2VideoStudio = () => {
    const [tab, setTab] = useState<TabKey>('home');
    const [language, setLanguage] = useState('English');
    const [isRtl, setIsRtl] = useState(false);
    const [filter, setFilter] = useState('All videos');
    const [search, setSearch] = useState('');
    const [progress, setProgress] = useState(0);
    const [generating, setGenerating] = useState(false);
    const [prompt, setPrompt] = useState('A cinematic shot of a futuristic city at night with flying cars.');
    const [negativePrompt, setNegativePrompt] = useState('blurry, noisy, low detail');
    const [generatedVideo] = useState('https://storage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4');

    const [builder, setBuilder] = useState({
        subject: 'futuristic samurai',
        location: 'neon-lit Tokyo street at night',
        action: 'walking in slow motion',
        mood: 'dramatic and intense',
        angle: 'low angle',
        movement: 'cinematic tracking shot',
        lighting: 'realistic cyberpunk lighting',
        style: 'cinematic',
        details: 'rain reflections and volumetric fog',
        colors: 'blue and magenta palette',
        quality: '4K ultra detailed smooth motion',
        negative: 'distorted face, jitter, artifacts',
    });
    const [builtPrompt, setBuiltPrompt] = useState('');

    const videos = [
        { title: 'Neon City Flythrough', resolution: '4K', duration: '30s', date: 'May 7, 2026', favorite: true },
        { title: 'Fantasy Forest Portal', resolution: '1080p', duration: '15s', date: 'May 5, 2026', favorite: false },
        { title: 'Anime Battle Intro', resolution: '2K', duration: '10s', date: 'May 4, 2026', favorite: true },
    ];

    const filteredVideos = useMemo(
        () =>
            videos.filter((video) => {
                if (filter === 'Favorites' && !video.favorite) return false;
                if (resolutions.includes(filter) && video.resolution !== filter) return false;
                return video.title.toLowerCase().includes(search.toLowerCase());
            }),
        [videos, filter, search]
    );

    const triggerGeneration = () => {
        setGenerating(true);
        setProgress(0);
        let localProgress = 0;
        const interval = setInterval(() => {
            localProgress += 10;
            setProgress(localProgress);
            if (localProgress >= 100) {
                clearInterval(interval);
                setGenerating(false);
            }
        }, 220);
    };

    return (
        <div className={'min-h-screen bg-slate-950 text-slate-100 p-6'} dir={isRtl ? 'rtl' : 'ltr'}>
            <div className={'mx-auto max-w-7xl'}>
                <div
                    className={
                        'rounded-2xl border border-slate-700/60 bg-gradient-to-r from-indigo-600/20 via-cyan-500/10 to-fuchsia-600/20 p-5 backdrop-blur-xl'
                    }
                >
                    <h1 className={'text-3xl font-bold'}>Prompt2Video AI</h1>
                    <p className={'text-slate-300 mt-2'}>Premium AI video generation SaaS mock platform.</p>
                </div>
                <div className={'mt-4 flex flex-wrap gap-2'}>
                    {(
                        [
                            'home',
                            'generator',
                            'prompt-builder',
                            'library',
                            'templates',
                            'pricing',
                            'settings',
                            'auth',
                            'admin',
                        ] as TabKey[]
                    ).map((item) => (
                        <button
                            key={item}
                            onClick={() => setTab(item)}
                            className={`rounded-xl px-4 py-2 text-sm capitalize ${
                                tab === item ? 'bg-indigo-500 text-white' : 'bg-slate-800 text-slate-300'
                            }`}
                        >
                            {item.replace('-', ' ')}
                        </button>
                    ))}
                </div>

                <AnimatePresence mode={'wait'}>
                    <motion.div
                        key={tab}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        className={'mt-6 space-y-6'}
                    >
                        {tab === 'home' && (
                            <section className={'grid gap-6 md:grid-cols-2'}>
                                <div className={'rounded-2xl border border-slate-700 bg-slate-900/80 p-6'}>
                                    <h2 className={'text-4xl font-semibold'}>
                                        Turn Any Prompt Into Stunning AI Videos
                                    </h2>
                                    <p className={'mt-3 text-slate-300'}>
                                        Create cinematic videos from text prompts with modern controls.
                                    </p>
                                    <textarea
                                        value={prompt}
                                        onChange={(e) => setPrompt(e.target.value)}
                                        className={'mt-4 h-28 w-full rounded-xl bg-slate-800 p-3'}
                                    />
                                    <button
                                        onClick={() => setTab('generator')}
                                        className={
                                            'mt-4 rounded-xl bg-gradient-to-r from-indigo-500 to-cyan-500 px-6 py-3 font-semibold'
                                        }
                                    >
                                        Generate Video
                                    </button>
                                    <div className={'mt-5 flex gap-2'}>
                                        {resolutions.map((r) => (
                                            <span key={r} className={'rounded-full bg-slate-800 px-3 py-1 text-xs'}>
                                                {r}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                                <div className={'rounded-2xl border border-slate-700 bg-slate-900/70 p-4'}>
                                    <video src={generatedVideo} controls className={'w-full rounded-xl'} />
                                </div>
                            </section>
                        )}

                        {tab === 'generator' && (
                            <section className={'rounded-2xl border border-slate-700 bg-slate-900/80 p-6'}>
                                <div className={'grid gap-4 md:grid-cols-2'}>
                                    <textarea
                                        value={prompt}
                                        onChange={(e) => setPrompt(e.target.value)}
                                        className={'h-36 rounded-xl bg-slate-800 p-3'}
                                    />
                                    <textarea
                                        value={negativePrompt}
                                        onChange={(e) => setNegativePrompt(e.target.value)}
                                        className={'h-36 rounded-xl bg-slate-800 p-3'}
                                    />
                                </div>
                                <div className={'mt-4 grid gap-3 md:grid-cols-4'}>
                                    {[
                                        styles,
                                        resolutions,
                                        durations,
                                        aspectRatios,
                                        fpsOptions,
                                        cameraMovements,
                                        lightings,
                                    ].map((group, idx) => (
                                        <select key={idx} className={'rounded-xl bg-slate-800 p-2'}>
                                            {group.map((o) => (
                                                <option key={o}>{o}</option>
                                            ))}
                                        </select>
                                    ))}
                                </div>
                                <div className={'mt-5 flex flex-wrap gap-2'}>
                                    <button
                                        onClick={triggerGeneration}
                                        className={'rounded-xl bg-gradient-to-r from-indigo-500 to-cyan-500 px-4 py-2'}
                                    >
                                        Generate
                                    </button>
                                    <button className={'rounded-xl bg-slate-800 px-4 py-2'}>
                                        <Wand2 className={'inline mr-2'} size={14} />
                                        Prompt Enhancement
                                    </button>
                                    <button className={'rounded-xl bg-slate-800 px-4 py-2'}>
                                        <Copy className={'inline mr-2'} size={14} />
                                        Copy Prompt
                                    </button>
                                </div>
                                {generating && (
                                    <div className={'mt-4'}>
                                        <p>Queue #A-102 • ETA 22 seconds • Progress {progress}%</p>
                                        <div className={'h-3 rounded-full bg-slate-800'}>
                                            <div
                                                style={{ width: `${progress}%` }}
                                                className={'h-3 rounded-full bg-cyan-400'}
                                            />
                                        </div>
                                    </div>
                                )}
                                <div className={'mt-6 grid gap-4 md:grid-cols-2'}>
                                    <video src={generatedVideo} controls className={'w-full rounded-xl'} />
                                    <div className={'space-y-2'}>
                                        <button className={'w-full rounded-xl bg-slate-800 p-3'}>
                                            <Download className={'inline mr-2'} size={14} />
                                            Download Video
                                        </button>
                                        <button className={'w-full rounded-xl bg-slate-800 p-3'}>Regenerate</button>
                                        <button className={'w-full rounded-xl bg-slate-800 p-3'}>
                                            Save to Library
                                        </button>
                                        <button className={'w-full rounded-xl bg-slate-800 p-3'}>Save Project</button>
                                    </div>
                                </div>
                            </section>
                        )}

                        {tab === 'prompt-builder' && (
                            <section className={'rounded-2xl border border-slate-700 bg-slate-900/80 p-6'}>
                                <div className={'grid gap-3 md:grid-cols-2'}>
                                    {Object.entries(builder).map(([k, v]) => (
                                        <input
                                            key={k}
                                            value={v}
                                            onChange={(e) => setBuilder((s) => ({ ...s, [k]: e.target.value }))}
                                            placeholder={k}
                                            className={'rounded-xl bg-slate-800 p-3'}
                                        />
                                    ))}
                                </div>
                                <button
                                    onClick={() =>
                                        setBuiltPrompt(
                                            `A highly detailed cinematic video of a ${builder.subject} ${builder.action} through ${builder.location}, ${builder.mood}, ${builder.angle}, ${builder.movement}, ${builder.lighting}, ${builder.style} style, ${builder.details}, ${builder.colors}, ${builder.quality}. Negative prompt: ${builder.negative}.`
                                        )
                                    }
                                    className={'mt-4 rounded-xl bg-gradient-to-r from-indigo-500 to-cyan-500 px-4 py-2'}
                                >
                                    <Sparkles className={'inline mr-2'} size={14} />
                                    Build Professional Prompt
                                </button>
                                {builtPrompt && <p className={'mt-4 rounded-xl bg-slate-800 p-4'}>{builtPrompt}</p>}
                            </section>
                        )}

                        {tab === 'library' && (
                            <section className={'rounded-2xl border border-slate-700 bg-slate-900/80 p-6'}>
                                <div className={'flex flex-wrap gap-2'}>
                                    {['All videos', ...resolutions, 'Favorites', 'Recent'].map((f) => (
                                        <button
                                            key={f}
                                            onClick={() => setFilter(f)}
                                            className={`rounded-full px-3 py-1 text-sm ${
                                                filter === f ? 'bg-cyan-500' : 'bg-slate-800'
                                            }`}
                                        >
                                            {f}
                                        </button>
                                    ))}
                                </div>
                                <div className={'mt-4 flex items-center rounded-xl bg-slate-800 px-3'}>
                                    <Search size={14} />
                                    <input
                                        value={search}
                                        onChange={(e) => setSearch(e.target.value)}
                                        placeholder={'Search videos'}
                                        className={'w-full bg-transparent p-2 outline-none'}
                                    />
                                </div>
                                <div className={'mt-4 grid gap-4 md:grid-cols-3'}>
                                    {filteredVideos.map((v) => (
                                        <div key={v.title} className={'rounded-xl border border-slate-700 p-3'}>
                                            <video src={generatedVideo} className={'rounded-lg'} />
                                            <h4 className={'mt-2 font-semibold'}>{v.title}</h4>
                                            <p className={'text-sm text-slate-300'}>
                                                {v.resolution} • {v.duration} • {v.date}
                                            </p>
                                            <div className={'mt-2 flex gap-2 text-xs'}>
                                                <button className={'rounded bg-slate-800 px-2 py-1'}>
                                                    <Download size={12} />
                                                </button>
                                                <button className={'rounded bg-slate-800 px-2 py-1'}>
                                                    <Trash2 size={12} />
                                                </button>
                                                <button className={'rounded bg-slate-800 px-2 py-1'}>
                                                    <Heart size={12} />
                                                </button>
                                                <button className={'rounded bg-slate-800 px-2 py-1'}>
                                                    <Play size={12} />
                                                </button>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </section>
                        )}

                        {tab === 'templates' && (
                            <section className={'grid gap-4 md:grid-cols-3'}>
                                {[
                                    'Cinematic',
                                    'Anime',
                                    'Gaming',
                                    'Product ads',
                                    'Social media reels',
                                    'YouTube intros',
                                    'TikTok videos',
                                    'Music videos',
                                    'Real estate',
                                    'Fashion',
                                    'Food',
                                    'Cars',
                                    'Fantasy',
                                    'Horror',
                                    'Sci-fi',
                                ].map((c) => (
                                    <div key={c} className={'rounded-xl border border-slate-700 bg-slate-900/80 p-4'}>
                                        <div
                                            className={
                                                'h-28 rounded-lg bg-gradient-to-br from-indigo-500/40 to-cyan-500/40'
                                            }
                                        />
                                        <h4 className={'mt-2 font-semibold'}>{c} Template</h4>
                                        <p className={'text-sm text-slate-300'}>
                                            High-converting {c.toLowerCase()} prompt starter.
                                        </p>
                                        <button className={'mt-2 rounded-lg bg-slate-800 px-3 py-1'}>
                                            Use Template
                                        </button>
                                    </div>
                                ))}
                            </section>
                        )}

                        {tab === 'pricing' && (
                            <section className={'grid gap-4 md:grid-cols-3'}>
                                {[
                                    ['Free', '5 videos/month, 720p, watermark, 5s'],
                                    ['Pro', '100 videos/month, 1080p+2K, no watermark, 30s'],
                                    ['Ultra', 'Unlimited, 4K, no watermark, 60s, commercial use'],
                                ].map((plan, idx) => (
                                    <div
                                        key={plan[0]}
                                        className={`rounded-xl border p-5 ${
                                            idx === 1
                                                ? 'border-cyan-400 bg-cyan-500/10'
                                                : 'border-slate-700 bg-slate-900/80'
                                        }`}
                                    >
                                        <h4 className={'text-xl font-semibold'}>{plan[0]}</h4>
                                        <p className={'mt-2 text-slate-300'}>{plan[1]}</p>
                                        <button
                                            className={
                                                'mt-4 w-full rounded-lg bg-gradient-to-r from-indigo-500 to-cyan-500 p-2'
                                            }
                                        >
                                            {idx === 1 ? 'Recommended' : 'Choose Plan'}
                                        </button>
                                    </div>
                                ))}
                            </section>
                        )}

                        {tab === 'settings' && (
                            <section
                                className={
                                    'rounded-2xl border border-slate-700 bg-slate-900/80 p-6 grid gap-3 md:grid-cols-2'
                                }
                            >
                                <input className={'rounded-xl bg-slate-800 p-3'} placeholder={'Profile information'} />
                                <select className={'rounded-xl bg-slate-800 p-3'}>
                                    <option>Dark</option>
                                    <option>Light</option>
                                    <option>System</option>
                                </select>
                                <select className={'rounded-xl bg-slate-800 p-3'}>
                                    {resolutions.map((r) => (
                                        <option key={r}>{r}</option>
                                    ))}
                                </select>
                                <select className={'rounded-xl bg-slate-800 p-3'}>
                                    {styles.map((s) => (
                                        <option key={s}>{s}</option>
                                    ))}
                                </select>
                                <select className={'rounded-xl bg-slate-800 p-3'}>
                                    {durations.map((d) => (
                                        <option key={d}>{d}</option>
                                    ))}
                                </select>
                                <input className={'rounded-xl bg-slate-800 p-3'} placeholder={'API key settings'} />
                                <input className={'rounded-xl bg-slate-800 p-3'} placeholder={'Billing settings'} />
                                <input className={'rounded-xl bg-slate-800 p-3'} placeholder={'Account security'} />
                                <div className={'rounded-xl bg-slate-800 p-3'}>
                                    <p>Language</p>
                                    <div className={'mt-2 flex gap-2'}>
                                        {['English', 'Arabic', 'French'].map((l) => (
                                            <button
                                                key={l}
                                                onClick={() => {
                                                    setLanguage(l);
                                                    setIsRtl(l === 'Arabic');
                                                }}
                                                className={`rounded px-3 py-1 ${
                                                    language === l ? 'bg-cyan-500' : 'bg-slate-700'
                                                }`}
                                            >
                                                {l}
                                            </button>
                                        ))}
                                    </div>
                                </div>
                            </section>
                        )}

                        {tab === 'auth' && (
                            <section className={'grid gap-4 md:grid-cols-2'}>
                                {['Sign in', 'Sign up', 'Forgot password', 'Profile'].map((card) => (
                                    <div
                                        key={card}
                                        className={'rounded-xl border border-slate-700 bg-slate-900/80 p-5'}
                                    >
                                        <h4 className={'text-xl font-semibold'}>{card}</h4>
                                        <input
                                            className={'mt-3 w-full rounded-lg bg-slate-800 p-2'}
                                            placeholder={'Email'}
                                        />
                                        <input
                                            className={'mt-2 w-full rounded-lg bg-slate-800 p-2'}
                                            placeholder={'Password'}
                                        />
                                        <button
                                            className={
                                                'mt-3 rounded-lg bg-gradient-to-r from-indigo-500 to-cyan-500 px-4 py-2'
                                            }
                                        >
                                            {card}
                                        </button>
                                    </div>
                                ))}
                            </section>
                        )}

                        {tab === 'admin' && (
                            <section className={'space-y-4'}>
                                <div className={'grid gap-4 md:grid-cols-5'}>
                                    {[
                                        'Total users: 12,540',
                                        'Videos: 288,901',
                                        'Active subscriptions: 6,214',
                                        'Server usage: 73%',
                                        'API usage: 1.2M/day',
                                    ].map((m) => (
                                        <div
                                            key={m}
                                            className={'rounded-xl border border-slate-700 bg-slate-900/80 p-4'}
                                        >
                                            {m}
                                        </div>
                                    ))}
                                </div>
                                <div className={'grid gap-4 md:grid-cols-2'}>
                                    <div className={'rounded-xl border border-slate-700 bg-slate-900/80 p-4'}>
                                        User management • Payment management • Reported content
                                    </div>
                                    <div className={'rounded-xl border border-slate-700 bg-slate-900/80 p-4'}>
                                        System status: Operational • Queue healthy • WebSocket online
                                    </div>
                                </div>
                            </section>
                        )}
                    </motion.div>
                </AnimatePresence>
            </div>
        </div>
    );
};

export default Prompt2VideoStudio;
