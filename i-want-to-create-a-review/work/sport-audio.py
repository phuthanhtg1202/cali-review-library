import sys, json, pathlib, os
sys.path.insert(0,os.path.abspath('speech-lib'))
import onnxruntime as ort
import lameenc
from piper import PiperVoice, SynthesisConfig
ori=ort.SessionOptions
def opt():
 s=ori()
 s.intra_op_num_threads=3
 return s
ort.SessionOptions=opt
v=PiperVoice.load("voice.onnx")
p=pathlib.Path("D:/cali-review/public/reviews/ff6-unit2-adventure-games/assets/audio")
p.mkdir(exist_ok=True)
data=json.loads(pathlib.Path('sport-audio.json').read_text(encoding='utf8'))
for i,(key,line) in enumerate(data.items()):
 file=p/(key+'.mp3')
 if file.exists():continue
 enc=lameenc.Encoder()
 enc.set_bit_rate(56)
 enc.set_in_sample_rate(v.config.sample_rate)
 enc.set_channels(1)
 enc.set_quality(2)
 raw=b''.join(ch.audio_int16_bytes+bytes(8500) for ch in v.synthesize(line.replace('___', 'blank').replace('’',"'"),syn_config=SynthesisConfig(length_scale=1.10)))
 file.write_bytes(enc.encode(raw)+enc.flush())
 if i%20==0:print(i,line,flush=True)
print('files',len(data))


