import { onBeforeUnmount, onMounted, ref, type Ref } from 'vue'

/** true, пока элемент пересекает вьюпорт (с учётом rootMargin/threshold). */
export function useInView(el: Ref<Element | null | undefined>, options: IntersectionObserverInit = {}) {
  const inView = ref(false)
  let io: IntersectionObserver | undefined
  onMounted(() => {
    if (!el.value) return
    io = new IntersectionObserver(([entry]) => { inView.value = entry.isIntersecting }, options)
    io.observe(el.value)
  })
  onBeforeUnmount(() => io?.disconnect())
  return inView
}
