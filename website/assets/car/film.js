// Lays the film over the photo on ppf-marketing.html. bare = the car, film = the same car wrapped, masks = which panels each package covers.
// Red is a partial front, green a full front, blue the full car. How the pictures are made: source/ppf-photo.
const VERTEX = `#version 300 es
in vec2 p; out vec2 uv; void main() { uv = vec2(p.x * .5 + .5, .5 - p.y * .5); gl_Position = vec4(p, 0., 1.); }`;
const FRAGMENT = `#version 300 es
precision highp float;
in vec2 uv; out vec4 color;
uniform sampler2D bare, film, masks; uniform vec3 done; uniform vec3 moving;
// How far along its own path the film is at this spot. Under 0 is covered, over 0 is still bare. In pixels of the 1600 px photo.
vec2 lay(vec2 q, vec2 dir, float from, float to, float at) {
  float s = dot(q, dir), across = dot(q, vec2(-dir.y, dir.x));
  float bow = 5. * sin(across * .013 + at * 3.) + 2. * sin(across * .041 - at * 5.);
  return vec2(s - mix(from - 40., to + 90., at) + bow, across);
}
void main() {
  vec2 q = uv * vec2(1600., 900.);
  vec3 m = texture(masks, uv).rgb;
  vec2 nose = vec2(.55, -.83);
  float s = dot(q, nose), late = max(0., s - 60.) * .75;                    // the mirrors go on last, soon after the hood
  float a = lay(q - nose * late, nose, -430., 160., done.x).x, b = lay(q + nose * max(0., q.y - 470.) * 1.2 * step(880., q.x), nose, -100., 305., done.y).x, c = lay(q, vec2(.99, -.14), 890., 1560., done.z).x;
  vec3 part = vec3(m.r, max(0., m.g - m.r), max(0., m.b - m.g));
  vec3 d = vec3(a, b, c), on = smoothstep(1.2, -1.2, d);
  float cover = dot(part, on);
  vec3 wave = moving * exp(-pow((d + 26.) / 17., vec3(2.)));                // the film lifts a little just behind its edge
  float lift = dot(part, wave);
  vec2 shift = nose * lift * 5. / vec2(1600., 900.);
  vec4 base = texture(bare, uv, -.6); vec3 dry = base.rgb, wet = texture(film, uv + shift, -.6).rgb;
  dry *= 1. - .42 * dot(part, moving * smoothstep(16., 0., d) * step(0., d));  // its shadow on the bare paint
  float gloss = dot(part, moving * (exp(-pow((d + 30.) / 9., vec3(2.))) * .34 + exp(-pow((d + 95.) / 40., vec3(2.))) * .13));
  wet = mix(wet, vec3(1., .93, .86), gloss * smoothstep(.05, .5, wet.r));
  vec3 rgb = mix(dry, wet, cover);
  float cut = dot(part, moving * exp(-pow((d + 1.6) / 1.5, vec3(2.))));      // the cut edge itself
  float rest = 4. * m.r * (1. - m.r) * m.g * (1. - on.y) * on.x * (1. - moving.y);
  rgb = mix(rgb, vec3(1., .9, .82), min(1., cut * .85) * step(.5, max(m.r, max(m.g, m.b))) + rest * .4 * step(.9, m.g));
  color = vec4(rgb * base.a, base.a);
}`;
const picture = async url => { const i = new Image(); i.src = url; await i.decode(); return i; };

export async function mount(small, at) {
  const tail = small ? "-1080" : "", here = n => new URL(`${n}${tail}.webp`, import.meta.url).href;
  const [bare, film, masks] = await Promise.all(["bare", "film", "masks"].map(n => picture(here(n))));
  const canvas = document.createElement("canvas"); canvas.setAttribute("aria-hidden", "true");
  const gl = canvas.getContext("webgl2", { alpha: true, antialias: false, powerPreference: "low-power" });
  if (!gl) throw new Error("no WebGL");
  const program = gl.createProgram();
  for (const [type, text] of [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, FRAGMENT]]) { const s = gl.createShader(type); gl.shaderSource(s, text); gl.compileShader(s); gl.attachShader(program, s); }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw new Error("the film effect did not start");
  gl.useProgram(program);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const p = gl.getAttribLocation(program, "p"); gl.enableVertexAttribArray(p); gl.vertexAttribPointer(p, 2, gl.FLOAT, false, 0, 0);
  [bare, film, masks].forEach((image, i) => {
    gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, image); gl.generateMipmap(gl.TEXTURE_2D);
    for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, k, v);
    gl.uniform1i(gl.getUniformLocation(program, ["bare", "film", "masks"][i]), i);
  });
  const done = gl.getUniformLocation(program, "done"), moving = gl.getUniformLocation(program, "moving"), clamp = v => Math.min(1, Math.max(0, v));
  let now = at + 1, frame = 0;
  const draw = () => {
    const d = [0, 1, 2].map(i => clamp(now - i));
    gl.uniform3f(done, ...d); gl.uniform3f(moving, ...d.map(v => clamp(Math.min(v, 1 - v) * 12)));
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  };
  const fit = () => {                                                        // as many pixels as the screen shows, so fine lines stay clean
    const w = Math.max(2, Math.min(bare.naturalWidth, Math.round((canvas.clientWidth || bare.naturalWidth) * (window.devicePixelRatio || 1)))), h = Math.round(w * 9 / 16);
    if (canvas.width != w || canvas.height != h) { canvas.width = w; canvas.height = h; gl.viewport(0, 0, w, h); }
    draw();
  };
  fit(); new ResizeObserver(fit).observe(canvas);
  return {
    canvas,
    set(i, quick) {                                                          // 0, 1 or 2: the package to show
      cancelAnimationFrame(frame);
      const from = now, to = i + 1, time = quick ? 0 : 700 + 1000 * Math.abs(to - from); let start = 0;
      if (!time) { now = to; return draw(); }
      const tick = t => { start ||= t; const x = clamp((t - start) / time), e = x < .5 ? 2 * x * x : 1 - 2 * (1 - x) ** 2; now = from + (to - from) * e; draw(); if (x < 1) frame = requestAnimationFrame(tick); };
      frame = requestAnimationFrame(tick);
    },
    show(v) { cancelAnimationFrame(frame); now = v; draw(); },               // for checking any moment in between
  };
}
