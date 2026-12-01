"use client";

import { useTranslations } from "next-intl";

import {
  Button,
  Checkbox,
  Input,
  Label,
  Select,
  Switch,
  Text,
  Textarea,
} from "@/components/atoms";
import { FormField, RadioGroup } from "@/components/molecules";
import { useToast } from "@/components/organisms";
import { useValidationMessage } from "@/lib/hooks/use-validation-message";
import { useZodForm } from "@/lib/hooks/use-zod-form";

import {
  COUNTRIES,
  PLANS,
  subscriptionSchema,
} from "../schemas/subscription-schema";
import { ShowcaseSection } from "./showcase-section";

export function FormsShowcase() {
  const t = useTranslations("showcase.forms");
  const message = useValidationMessage();
  const { toast } = useToast();
  const { errors, isSubmitting, handleSubmit } = useZodForm(
    subscriptionSchema,
    ({ name }) => toast({ message: t("success", { name }), tone: "success" }),
  );

  return (
    <ShowcaseSection title={t("title")}>
      <form noValidate onSubmit={handleSubmit} className="grid gap-4">
        <FormField label={t("name")} error={message(errors.name)}>
          {(controlProps) => <Input {...controlProps} name="name" />}
        </FormField>
        <FormField
          label={t("email")}
          hint={t("emailHint")}
          error={message(errors.email)}
        >
          {(controlProps) => (
            <Input {...controlProps} name="email" type="email" />
          )}
        </FormField>
        <FormField label={t("country")} error={message(errors.country)}>
          {(controlProps) => (
            <Select {...controlProps} name="country">
              {COUNTRIES.map((country) => (
                <option key={country} value={country}>
                  {t(`countries.${country}`)}
                </option>
              ))}
            </Select>
          )}
        </FormField>
        <RadioGroup
          legend={t("plan")}
          name="plan"
          defaultValue="monthly"
          options={PLANS.map((plan) => ({
            value: plan,
            label: t(`plans.${plan}`),
          }))}
          error={message(errors.plan)}
        />
        <FormField label={t("message")}>
          {(controlProps) => <Textarea {...controlProps} name="message" />}
        </FormField>
        <div className="flex items-center gap-2">
          <Switch id="newsletter" name="newsletter" />
          <Label htmlFor="newsletter">{t("newsletter")}</Label>
        </div>
        <div className="grid gap-1">
          <div className="flex items-center gap-2">
            <Checkbox
              id="terms"
              name="terms"
              aria-invalid={errors.terms ? true : undefined}
              aria-describedby={errors.terms ? "terms-error" : undefined}
            />
            <Label htmlFor="terms">{t("terms")}</Label>
          </div>
          {errors.terms ? (
            <Text id="terms-error" variant="caption" tone="danger">
              {message(errors.terms)}
            </Text>
          ) : null}
        </div>
        <Button type="submit" disabled={isSubmitting}>
          {t("submit")}
        </Button>
      </form>
    </ShowcaseSection>
  );
}
