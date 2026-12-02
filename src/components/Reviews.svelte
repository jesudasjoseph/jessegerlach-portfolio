<script lang="ts">
  import { fade, fly } from 'svelte/transition'

  import type { NodeAppHeadersJson } from 'astro'
  import { type CollectionEntry } from 'astro:content'
  import { onDestroy, onMount } from 'svelte'

  interface Props {
    initialReview: CollectionEntry<'review'>
  }

  const { initialReview }: Props = $props()

  let reviews: CollectionEntry<'review'>['data'][] = $state([
    initialReview.data,
  ])
  let reviewIndex = $state(0)

  let timeout: number | undefined

  onMount(async () => {
    const response = await fetch('/reviews.json')
    reviews = await response.json()

    timeout = setTimeout(() => {
      if (reviewIndex < reviews.length - 1) reviewIndex += 1
      else reviewIndex = 0
    }, 1000)
  })

  onDestroy(() => {
    clearTimeout(timeout)
  })
</script>

<div class="relative">
  <div class="grid grid-cols-1 grid-rows-1">
    {#each reviews as review, index (review.id)}
      {#if index == reviewIndex}
        <div
          class="bg-gray-800 p-10 shadow-lg col-1 row-1 h-min"
          out:fly={{ x: '-1000px' }}
          in:fly={{ x: '1000px' }}
        >
          <div class="sm:flex sm:items-center sm:justify-between mb-4 sm:mb-12">
            <h3 class="text-2xl sm:text-3xl">{reviews[reviewIndex].author}</h3>
            <span class="text-4xl leading-0 hidden sm:block">=&bull;=</span>
            <p class="text-xl mb-0 sm:text-2xl">
              {reviews[reviewIndex].rating} Stars
            </p>
            <span class="text-4xl leading-0 hidden sm:block">=&bull;=</span>
            <p class="text-xl mb-0 sm:text-2xl">{reviews[reviewIndex].price}</p>
          </div>

          <p class="text-2xl sm:text-3xl leading-snug mb-0">
            <span
              class="text-4xl sm:text-5xl inline-block -rotate-6 leading-0 translate-y-1 -translate-x-1 sm:translate-y-2"
            >
              "
            </span>
            {reviews[reviewIndex].content}
            <span
              class="text-4xl sm:text-5xl inline-block leading-0 translate-y-1 sm:translate-y-2 translate-x-1 rotate-6"
            >
              "
            </span>
          </p>
        </div>
      {/if}
    {/each}
  </div>

  <!--   {#if reviewIndex > 0}
    <button
      class="last-review absolute -left-16 top-1/2 -translate-y-1/2 text-5xl font-serif
        text-shadow-page select-none transition-all duration-150 hover:-translate-y-5
        cursor-pointer active:-translate-y-4 hover:text-shadow-page-hover active:text-shadow-page-active"
      onclick={() => {
        if (0 < reviewIndex) reviewIndex -= 1
      }}
    >
      {'<'}
    </button>
  {/if} -->
  {#if reviews.length && reviewIndex < reviews.length - 1}
    <button
      class="next-review absolute -right-16 top-1/2 -translate-y-1/2 text-5xl font-serif
        text-shadow-page select-none transition-all duration-150 hover:-translate-y-5
        cursor-pointer active:-translate-y-4 hover:text-shadow-page-hover active:text-shadow-page-active"
      onclick={() => {
        if (reviewIndex < reviews.length) reviewIndex += 1
      }}
    >
      {'>'}
    </button>
  {/if}
</div>
