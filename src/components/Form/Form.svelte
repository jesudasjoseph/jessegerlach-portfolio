<script lang="ts">
  import type { Questions } from './declarations'
  import type { FormEventHandler } from 'svelte/elements'
  import Question from './Question.svelte'
  import { onMount, type Snippet } from 'svelte'

  interface Props {
    children: Snippet
    web3formsKey: string
    filled?: boolean
    questions: Questions
    handleSubmit: FormEventHandler<HTMLFormElement>
    onsubmit: () => void
  }

  let {
    children,
    web3formsKey,
    filled = $bindable(false),
    questions,
    handleSubmit,
    onsubmit,
  }: Props = $props()

  let answers = $state(
    Object.fromEntries(questions.map((value) => [value.id, '']))
  )

  let reviewScrolled = $state(false)

  $effect(() => {
    filled = Object.values(answers).every((v) => v)
  })

  const smoothScroll = (id: string) => {
    document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  onMount(() => {
    const review = document.querySelector('#review')

    const scrollCallback = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.target == review && entry.intersectionRatio > 0)
          reviewScrolled = true
      })
    }

    const observer = new IntersectionObserver(scrollCallback, {
      root: null,
      rootMargin: '0px',
      scrollMargin: '0px',
      threshold: 0.1,
    })

    if (review) observer.observe(review)
    return () => {
      if (review) observer.unobserve(review)
    }
  })
</script>

<form onsubmit={handleSubmit} class="scroll-smooth m-auto md:max-w-3xl px-8">
  <input type="hidden" name="access_key" value={web3formsKey} />
  <input
    hidden
    name="Fiction/NonFiction"
    id="fiction-non-fiction"
    type="text"
    value="Fiction"
  />
  <div>
    {#each questions as question, index}
      <div
        class="min-h-screen flex items-center justify-start flex-col relative pt-8 pb-30 mb-[25dvh]"
        id="{question.id}-container"
      >
        <Question {question} {index} bind:value={answers[question.id]} />
        {#if questions.length == index + 1}
          <button
            type="button"
            class="btn absolute bottom-8 m-0"
            onclick={() => smoothScroll('#review')}
          >
            Review Answers
          </button>
        {:else if reviewScrolled}
          <button
            type="button"
            class="btn absolute bottom-8 m-0"
            onclick={() => smoothScroll(`#review`)}
          >
            Back to Review
          </button>
        {:else}
          <button
            type="button"
            class="btn absolute bottom-8 m-0"
            onclick={() =>
              smoothScroll(`#${questions[index + 1].id}-container`)}
          >
            Next Question
          </button>
        {/if}
      </div>
    {/each}
    <div id="review" class="py-8">
      <h2 class="text-3xl mb-8">Review</h2>
      <ol class="list-outside marker:text-3xl">
        {#each questions as question, index}
          <li class="mb-16">
            <button
              class="text-xl text-left cursor-pointer mb-4 hover:underline"
              type="button"
              onclick={() => {
                smoothScroll(`#${question.id}-container`)
              }}
            >
              <span class="text-3xl font-bold">{index + 1}.</span>
              {question.label}
            </button>
            <p
              class="text-xl border-b border-gray-600 p-2 {answers[question.id]
                ? ''
                : 'text-red-400'}"
            >
              {answers[question.id] ? answers[question.id] : 'No Answer'}
            </p>
          </li>
        {/each}
      </ol>
    </div>

    <button
      type="button"
      class="btn text-lg"
      disabled={!filled}
      onclick={onsubmit}
    >
      Submit
    </button>
  </div>

  {@render children()}
</form>
