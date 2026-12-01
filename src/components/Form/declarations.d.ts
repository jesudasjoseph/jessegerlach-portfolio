export interface Question {
  label: string
  name: string
  id: string
  intro?: string
}

export interface PackageQuestion extends Question {
  type: 'package'
  choices: string[]
  choiceDescriptions: string[]
}

export interface MultipleChoiceQuestion extends Question {
  type: 'multiple-choice'
  choices: string[]
}

export interface RadioQuestion extends Question {
  type: 'radio'
  choices: string[]
}

export interface TextQuestion extends Question {
  type: 'text' | 'long-text'
}

export type Questions = (Question &
  (PackageQuestion | MultipleChoiceQuestion | RadioQuestion | TextQuestion))[]
