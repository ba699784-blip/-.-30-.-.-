from moviepy import ImageClip, AudioFileClip, concatenate_videoclips, vfx, afx
import os

os.chdir("/home/user/-.-30-.-.-")

VIDEO_SIZE = (1280, 720)
FPS = 24

def make_scene(image_path, audio_path=None, extra_duration=0.7):
    img = ImageClip(image_path).resized(VIDEO_SIZE)
    if audio_path:
        audio = AudioFileClip(audio_path)
        duration = audio.duration + extra_duration
        audio = audio.with_effects([afx.AudioFadeIn(0.05), afx.AudioFadeOut(0.2)])
    else:
        audio = None
        duration = 3.0

    img = img.with_duration(duration)
    # Add slow zoom-in (ken burns)
    img = img.resized(lambda t: 1 + 0.03 * t)
    # Add fades
    img = img.with_effects([vfx.CrossFadeIn(0.3), vfx.CrossFadeOut(0.3)])
    if audio is not None:
        img = img.with_audio(audio)
    return img


print("Building scenes...")
scenes = []

# Intro scene - boiling pot opening
intro = ImageClip("scene01_opening.jpg").resized(VIDEO_SIZE).with_duration(3.5)
intro = intro.with_effects([vfx.CrossFadeIn(0.5), vfx.CrossFadeOut(0.3)])
scenes.append(intro)

# All dialogue scenes in order
scenes.append(make_scene("scene02_ramzi.jpg", "ramzi_01.mp3"))
scenes.append(make_scene("scene03_mohammed.jpg", "mohammed_01.mp3"))
scenes.append(make_scene("scene04_ramzi_angry.jpg", "ramzi_02.mp3"))
scenes.append(make_scene("scene03_mohammed.jpg", "mohammed_02.mp3"))
scenes.append(make_scene("scene05_ramzi_sacred.jpg", "ramzi_03.mp3"))
scenes.append(make_scene("scene06_spice_steam.jpg", "ramzi_04.mp3"))
scenes.append(make_scene("scene07_mohammed_fork.jpg", "mohammed_03.mp3"))
scenes.append(make_scene("scene08_darkness.jpg", "ramzi_05.mp3"))

print("Joining clips...")
final_video = concatenate_videoclips(scenes, method="compose", padding=-0.15)

output_file = "معركة_الإندومي_الخاسرة.mp4"
print(f"Rendering to {output_file} (this may take a minute)...")
final_video.write_videofile(
    output_file,
    fps=FPS,
    codec="libx264",
    audio_codec="aac",
    bitrate="1800k",
    preset="medium",
    threads=4,
    logger="bar"
)

print("\n✅ Done! Video created successfully!")
print(f"Duration: {final_video.duration:.1f} seconds")
