<script lang="ts">
  import nonFictionQuestions from './nonFictionQuestions'
  import Contract from './Contract.svelte'
  import Form from './Form.svelte'

  const { web3formsKey } = $props()

  function handleSubmit(event: Event) {
    event.preventDefault()
    const form = event.target as HTMLFormElement
    const formData = new FormData(form)

    fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      body: formData,
    })
      .then((response) => response.json())
      .then((data) => {
        if (data.success) {
          form.reset()
          window.location.href = '/forms/thank-you'
        } else {
          throw Error('Form submission failed')
        }
      })
      .catch((e) => {
        throw e
      })
  }

  let contractDialog: HTMLDialogElement
  let contractRead: null | boolean = $state(null)
  let formFilled = $state(false)
</script>

<Form
  {web3formsKey}
  {handleSubmit}
  questions={nonFictionQuestions}
  bind:filled={formFilled}
  onsubmit={() => {
    contractDialog.showModal()
  }}
>
  <dialog
    class="top-1/2 left-1/2 -translate-1/2 rounded-3xl bg-gray-700 text-white backdrop:bg-gray-900/80"
    bind:this={contractDialog}
  >
    <div class="m-4 mb-2 flex justify-between items-baseline">
      <h1 class="text-2xl">
        Writing Coaching & Developmental Editing Services Agreement: Terms
        Preview
      </h1>
      <button
        class="cursor-pointer p-3 group relative"
        type="button"
        onclick={() => {
          contractDialog.close()
        }}
      >
        <div>
          <div
            class="border w-4 -rotate-45 group-hover:scale-110 absolute left-1/2 top-1/2 -translate-x-1/2 translate-y-1/2 duration-150 transition-all"
          ></div>
          <div
            class="border w-4 rotate-45 group-hover:scale-110 absolute left-1/2 top-1/2 -translate-x-1/2 translate-y-1/2 duration-150 transition-all"
          ></div>
        </div>
        <span class="sr-only">Cancel</span>
      </button>
    </div>
    <div class="max-h-[75dvh] overflow-scroll px-4 mb-4 contract">
      <Contract />
      <div class="border-t mx-4 my-8"></div>
      <div class="flex justify-between items-center gap-8 px-4 pb-8">
        <label class="cursor-pointer flex items-center gap-4">
          <input
            type="checkbox"
            required
            name="Read Contract"
            bind:checked={contractRead}
          />
          <p class="m-0">
            I have read the above contract and hereby express my intent to
            proceed with the contract.
          </p>
        </label>
        <button
          class="btn py-3 my-0"
          type="submit"
          disabled={!(formFilled && contractRead)}>Submit</button
        >
      </div>
    </div>
  </dialog>
</Form>
