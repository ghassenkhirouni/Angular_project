import { afterRenderEffect, Component, computed, DestroyRef, ElementRef, inject, signal, viewChild } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Answers, answerLabel, EUR_RATE, Estimate, estimate, STEPS, Step } from '../../core/budget';

interface Message {
  from: 'bot' | 'user';
  text?: string;
  result?: Estimate;
}

type Value = number | string | string[];

@Component({
  selector: 'app-budget',
  imports: [RouterLink],
  templateUrl: './budget.html',
  styleUrl: './budget.css',
})
export class Budget {
  private readonly scroller = viewChild.required<ElementRef<HTMLElement>>('scroller');

  protected readonly eurRate = EUR_RATE;
  private readonly nf = new Intl.NumberFormat('fr-FR', { maximumFractionDigits: 0 });
  protected readonly fmt = (n: number) => this.nf.format(n);
  protected readonly messages = signal<Message[]>([]);
  protected readonly typing = signal(false);
  /** Indice de la question en cours ; STEPS.length = terminé. */
  protected readonly stepIndex = signal(-1);
  protected readonly step = computed<Step | null>(() => STEPS[this.stepIndex()] ?? null);
  protected readonly finished = computed(() => this.stepIndex() >= STEPS.length);
  protected readonly progress = computed(() => Math.round((Math.max(0, this.stepIndex()) / STEPS.length) * 100));

  protected readonly number = signal(2);
  protected readonly selected = signal<string[]>([]);

  private answers: Partial<Record<keyof Answers, Value>> = {};
  private timer?: ReturnType<typeof setTimeout>;

  constructor() {
    inject(DestroyRef).onDestroy(() => clearTimeout(this.timer));
    afterRenderEffect(() => {
      this.messages();
      this.typing();
      const el = this.scroller().nativeElement;
      el.scrollTo({ top: el.scrollHeight, behavior: 'smooth' });
    });
    this.restart();
  }

  protected restart(): void {
    clearTimeout(this.timer);
    this.answers = {};
    this.messages.set([]);
    this.stepIndex.set(-1);
    this.say('Bonjour ! 👋 Je suis l’assistant budget de Visit Tunisia. Je vous pose quelques questions et je vous estime le coût d’un séjour à Djerba.', () => this.next());
  }

  protected setNumber(delta: number): void {
    const s = this.step();
    if (s?.type !== 'number') return;
    this.number.set(Math.min(s.max, Math.max(s.min, this.number() + delta)));
  }

  protected onNumberInput(raw: string): void {
    const s = this.step();
    if (s?.type !== 'number') return;
    const n = Math.round(Number(raw));
    if (Number.isFinite(n)) this.number.set(Math.min(s.max, Math.max(s.min, n)));
  }

  protected submitNumber(): void {
    this.answer(this.number());
  }

  protected toggle(value: string): void {
    this.selected.update((list) => (list.includes(value) ? list.filter((v) => v !== value) : [...list, value]));
  }

  protected submitMulti(): void {
    this.answer(this.selected());
  }

  protected answer(value: Value): void {
    const step = this.step();
    if (!step || this.typing()) return;
    this.answers[step.id] = value;
    this.messages.update((m) => [...m, { from: 'user', text: answerLabel(step, value) }]);
    this.next();
  }

  private next(): void {
    const index = this.stepIndex() + 1;
    this.stepIndex.set(index);
    const step = STEPS[index];

    if (step) {
      if (step.type === 'number') this.number.set(step.default);
      if (step.type === 'multi') this.selected.set([]);
      this.say(step.question);
      return;
    }

    const result = estimate(this.toAnswers());
    this.say('Merci ! Voici mon estimation pour votre séjour à Djerba :', () =>
      this.messages.update((m) => [...m, { from: 'bot', result }]),
    );
  }

  private toAnswers(): Answers {
    const a = this.answers;
    return {
      adults: a.adults as number,
      children: a.children as number,
      nights: a.nights as number,
      month: Number(a.month),
      origin: a.origin as string,
      lodging: a.lodging as string,
      meals: a.meals as string,
      local: a.local as string,
      activities: (a.activities as string[]) ?? [],
    };
  }

  /** Affiche un message du bot après une courte pause « en train d'écrire ». */
  private say(text: string, then?: () => void): void {
    this.typing.set(true);
    clearTimeout(this.timer);
    this.timer = setTimeout(() => {
      this.typing.set(false);
      this.messages.update((m) => [...m, { from: 'bot', text }]);
      then?.();
    }, 550);
  }
}
