<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { prefersReducedMotion } from '../lib/motion'

// Rendered below native resolution: the noise is soft, so upscaling is invisible.
const RESOLUTION_SCALE = 0.5

const VERTEX = `
attribute vec2 a_position;
void main() {
  gl_Position = vec4(a_position, 0.0, 1.0);
}`

const FRAGMENT = `
precision highp float;
uniform vec2 u_res;
uniform float u_time;
uniform vec2 u_mouse;

float hash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
    mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
    u.y
  );
}

float fbm(vec2 p) {
  float value = 0.0;
  float amplitude = 0.5;
  for (int i = 0; i < 5; i++) {
    value += amplitude * noise(p);
    p = p * 2.02 + vec2(13.1, 7.7);
    amplitude *= 0.5;
  }
  return value;
}

void main() {
  vec2 p = (gl_FragCoord.xy - 0.5 * u_res) / u_res.y;
  float t = u_time * 0.06;
  vec2 m = (u_mouse - 0.5) * 0.4;

  // Domain warping: noise fed back into itself gives the fluid look.
  vec2 q = vec2(fbm(p * 1.4 + t + m), fbm(p * 1.4 - t + 4.2));
  vec2 r = vec2(
    fbm(p * 1.8 + 3.0 * q + vec2(1.7, 9.2) + t * 1.5),
    fbm(p * 1.8 + 3.0 * q + vec2(8.3, 2.8) - t)
  );
  float f = fbm(p * 1.6 + 3.0 * r);

  vec3 ink = vec3(0.027, 0.027, 0.039);
  vec3 violet = vec3(0.482, 0.361, 1.0);
  vec3 cyan = vec3(0.2, 0.75, 1.0);
  vec3 lime = vec3(0.776, 1.0, 0.29);

  vec3 color = mix(ink, violet, smoothstep(0.3, 0.9, f) * 0.8);
  color = mix(color, cyan, smoothstep(0.45, 1.0, r.x) * 0.4 * f);
  color = mix(color, lime, smoothstep(0.55, 1.0, q.y * f * 2.0) * 0.35);
  color *= smoothstep(1.3, 0.1, length(p * vec2(0.8, 1.1)));

  gl_FragColor = vec4(mix(ink, color, 0.9), 1.0);
}`

const canvas = ref<HTMLCanvasElement | null>(null)
const failed = ref(false)

let cleanup: (() => void) | undefined

function compile(gl: WebGLRenderingContext, type: number, source: string) {
  const shader = gl.createShader(type)!
  gl.shaderSource(shader, source)
  gl.compileShader(shader)
  return gl.getShaderParameter(shader, gl.COMPILE_STATUS) ? shader : null
}

onMounted(() => {
  const el = canvas.value!
  const gl = el.getContext('webgl', { antialias: false, powerPreference: 'low-power' })
  const vertex = gl && compile(gl, gl.VERTEX_SHADER, VERTEX)
  const fragment = gl && compile(gl, gl.FRAGMENT_SHADER, FRAGMENT)
  if (!gl || !vertex || !fragment) {
    failed.value = true
    return
  }

  const program = gl.createProgram()!
  gl.attachShader(program, vertex)
  gl.attachShader(program, fragment)
  gl.linkProgram(program)
  gl.useProgram(program)

  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer())
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)
  const position = gl.getAttribLocation(program, 'a_position')
  gl.enableVertexAttribArray(position)
  gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0)

  const uRes = gl.getUniformLocation(program, 'u_res')
  const uTime = gl.getUniformLocation(program, 'u_time')
  const uMouse = gl.getUniformLocation(program, 'u_mouse')

  const mouse = { x: 0.5, y: 0.5, targetX: 0.5, targetY: 0.5 }
  const still = prefersReducedMotion()
  let frame = 0
  let visible = true

  const draw = (now: number) => {
    mouse.x += (mouse.targetX - mouse.x) * 0.04
    mouse.y += (mouse.targetY - mouse.y) * 0.04
    gl.uniform2f(uRes, el.width, el.height)
    gl.uniform1f(uTime, still ? 12 : now / 1000)
    gl.uniform2f(uMouse, mouse.x, mouse.y)
    gl.drawArrays(gl.TRIANGLES, 0, 3)
  }

  const loop = (now: number) => {
    draw(now)
    frame = requestAnimationFrame(loop)
  }

  const start = () => {
    cancelAnimationFrame(frame)
    if (still) draw(0)
    else if (visible) frame = requestAnimationFrame(loop)
  }

  const resize = () => {
    el.width = Math.max(1, Math.floor(el.clientWidth * RESOLUTION_SCALE))
    el.height = Math.max(1, Math.floor(el.clientHeight * RESOLUTION_SCALE))
    gl.viewport(0, 0, el.width, el.height)
    if (still) draw(0)
  }

  const onMove = (event: PointerEvent) => {
    mouse.targetX = event.clientX / window.innerWidth
    mouse.targetY = 1 - event.clientY / window.innerHeight
  }

  // Stop rendering once the hero has scrolled out of view.
  const observer = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting
    start()
  })
  const resizeObserver = new ResizeObserver(resize)

  resize()
  observer.observe(el)
  resizeObserver.observe(el)
  window.addEventListener('pointermove', onMove, { passive: true })

  cleanup = () => {
    cancelAnimationFrame(frame)
    observer.disconnect()
    resizeObserver.disconnect()
    window.removeEventListener('pointermove', onMove)
  }
})

onBeforeUnmount(() => cleanup?.())
</script>

<template>
  <div aria-hidden="true" class="absolute inset-0 -z-10 overflow-hidden">
    <canvas v-if="!failed" ref="canvas" class="size-full" />
    <!-- Static fallback when WebGL is unavailable -->
    <div
      v-else
      class="size-full bg-[radial-gradient(60%_60%_at_30%_30%,rgb(123_92_255/0.45),transparent),radial-gradient(50%_50%_at_75%_70%,rgb(198_255_74/0.18),transparent)]"
    />
    <div class="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-ink to-transparent" />
  </div>
</template>
