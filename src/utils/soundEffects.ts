class SoundEffects {
    sounds: Record<string, HTMLAudioElement>;
    isMuted: boolean;
    volume: number;

    constructor() {
        this.sounds = {};
        this.isMuted = false;
        this.volume = 0.5;
        if (typeof window !== 'undefined') {
            this.init();
        }
    }

    init() {
        this.loadSound("notification", "/assets/sounds/notification.mp3");
        this.loadSound("magic", "/assets/sounds/magic.mp3");
        this.loadSound("click", "/assets/sounds/click.mp3");
    }

    loadSound(name: string, path: string) {
        try {
            this.sounds[name] = new Audio(path);
            this.sounds[name].volume = this.volume;
            this.sounds[name].preload = "auto";
        } catch (error) {
            console.warn(`Failed to load sound: ${name}`, error);
        }
    }

    play(soundName: string) {
        if (this.isMuted) return;

        const sound = this.sounds[soundName];
        if (sound) {
            const soundClone = sound.cloneNode() as HTMLAudioElement;
            soundClone.volume = this.volume;

            soundClone.play().catch((error) => {
                console.warn(`Failed to play sound: ${soundName}`, error);
            });
        }
    }

    setVolume(volume: number) {
        this.volume = Math.max(0, Math.min(1, volume));
        Object.values(this.sounds).forEach((sound) => {
            if (sound) sound.volume = this.volume;
        });
    }

    mute() {
        this.isMuted = true;
    }

    unmute() {
        this.isMuted = false;
    }

    toggleMute() {
        this.isMuted = !this.isMuted;
        return this.isMuted;
    }

    playNotification() {
        this.play("notification");
    }

    playMagic() {
        this.play("magic");
    }

    playClick() {
        this.play("click");
    }
}

const soundEffects = new SoundEffects();

export default soundEffects;
