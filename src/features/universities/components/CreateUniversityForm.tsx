'use client'

import { useState } from 'react'
import { createUniversity } from '@/features/universities/actions'
import { InputField } from '@/components/form/input-field'
import { SubmitButton } from '@/components/form/submit-button'
import { FormWrapper } from '@/components/form/form-wrapper'
import { FIELD_STYLES } from '@/components/form/field-surface'
import { FormModal } from '@/components/ui/form-modal'
import { useDisclosureForm } from '@/lib/use-disclosure-form'
import { Plus } from 'lucide-react'

function toSlug(name: string) {
    return name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
}

export function CreateUniversityForm() {
    const [slug, setSlug] = useState('')
    const { open, setOpen, state, formAction, formRef } = useDisclosureForm(
        createUniversity,
        { error: null },
        () => setSlug(''),
    )

    return (
        <FormModal
            open={open}
            onOpenChange={setOpen}
            trigger={{ icon: <Plus size={15} strokeWidth={1.7} />, label: 'Add university' }}
            title="Add university"
        >
            <form ref={formRef} action={formAction}>
                <FormWrapper error={state?.error ?? undefined}>
                    <InputField
                        id="name"
                        label="University name"
                        type="text"
                        placeholder="Massachusetts Institute of Technology"
                        onChange={(e: React.ChangeEvent<HTMLInputElement>) => setSlug(toSlug(e.target.value))}
                    />
                    <InputField id="domain" label="Email domain" type="text" placeholder="mit.edu" />
                    <div className="space-y-1.5">
                        <InputField
                            id="slug"
                            label="Slug"
                            type="text"
                            placeholder="mit"
                            value={slug}
                            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setSlug(e.target.value)}
                        />
                        <p className={FIELD_STYLES.help}>URL-safe identifier, generated from the name</p>
                    </div>

                    <div className="flex items-center gap-2.5 pt-1">
                        <button type="button" onClick={() => setOpen(false)} className={FIELD_STYLES.cancel}>
                            Cancel
                        </button>
                        <SubmitButton label="Add university" loadingLabel="Adding…" />
                    </div>
                </FormWrapper>
            </form>
        </FormModal>
    )
}
