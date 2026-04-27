import { browser } from '$app/environment';

export interface UserProfile {
	name: string;
	unit: 'metric' | 'imperial';
	weight: number;
	height: number;
	age: number;
	activity: string;
	targetWeight: number;
	duration: number;
	country: string;
	city: string;
	budget: 'budget' | 'moderate' | 'premium';
}

export interface Meal {
	name: string;
	plan: string;
	logged: boolean;
}

export interface Workout {
	id: string | number;
	text: string;
	completed: boolean;
}

export interface DayPlan {
	day: string;
	date: string;
	meals: Meal[];
	workouts: Workout[];
	waterGoal: number;
	waterLogged: number;
	calories?: number;
	protein?: number;
	carbs?: number;
	fat?: number;
}

export interface PlanData {
	days: DayPlan[];
}

const STORAGE_KEY = 'diet-plan-store';

class PlanStore {
	profile = $state<UserProfile | null>(null);
	plan = $state<PlanData | null>(null);
	currentDayIndex = $state(0);
	startDate = $state<string | null>(null);

	constructor() {
		if (browser) {
			const stored = localStorage.getItem(STORAGE_KEY);
			if (stored) {
				try {
					const parsed = JSON.parse(stored);
					this.profile = parsed.profile;
					this.plan = parsed.plan;
					this.currentDayIndex = parsed.currentDayIndex ?? 0;
					this.startDate = parsed.startDate ?? null;
				} catch (e) {
					console.error('Failed to parse stored plan', e);
				}
			}

			$effect.root(() => {
				$effect(() => {
					localStorage.setItem(STORAGE_KEY, JSON.stringify({
						profile: this.profile,
						plan: this.plan,
						currentDayIndex: this.currentDayIndex,
						startDate: this.startDate
					}));
				});
			});
		}
	}

	setProfile(profile: UserProfile) {
		this.profile = profile;
	}

	setPlan(plan: PlanData) {
		this.plan = plan;
		if (!this.startDate) {
			this.startDate = new Date().toISOString();
		}
	}

	toggleMeal(dayIndex: number, mealName: string) {
		if (!this.plan) return;
		const day = this.plan.days[dayIndex];
		const meal = day.meals.find(m => m.name === mealName);
		if (meal) {
			meal.logged = !meal.logged;
		}
	}

	toggleWorkout(dayIndex: number, workoutId: string | number) {
		if (!this.plan) return;
		const day = this.plan.days[dayIndex];
		const workout = day.workouts.find(w => w.id === workoutId);
		if (workout) {
			workout.completed = !workout.completed;
		}
	}

	updateWater(dayIndex: number, amount: number) {
		if (!this.plan) return;
		this.plan.days[dayIndex].waterLogged = amount;
	}

	clear() {
		this.profile = null;
		this.plan = null;
		this.currentDayIndex = 0;
		this.startDate = null;
		if (browser) {
			localStorage.removeItem(STORAGE_KEY);
		}
	}
}

export const planStore = new PlanStore();
