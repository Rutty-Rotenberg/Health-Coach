import type { FormDefinition, FormKey } from '../types'
import { bloodTestsForm } from './bloodTests'
import { diagnosisForm } from './diagnosis'
import { intakeForm } from './intake'

export const forms: Record<FormKey, FormDefinition> = {
  intake: intakeForm,
  blood_tests: bloodTestsForm,
  diagnosis: diagnosisForm,
}
