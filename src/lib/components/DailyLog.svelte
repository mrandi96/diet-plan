<script lang="ts">
	import * as Card from "$lib/components/ui/card";
	import { Info } from "@lucide/svelte";
	import type { Workout } from "$lib/stores/planStore.svelte";

	let { workouts = [], onToggle } = $props<{ 
		workouts?: Workout[],
		onToggle: (id: string | number) => void
	}>();

	function openInfo(task: string) {
		const query = encodeURIComponent(`${task} exercise form how to do properly`);
		window.open(`https://www.google.com/search?q=${query}`, '_blank');
	}
</script>

<Card.Root class="w-full bg-secondary/10 border-2 border-secondary/20 shadow-sm">
	<Card.Header>
		<Card.Title class="text-xl font-semibold text-foreground">Workout & Activity Log</Card.Title>
		<Card.Description class="text-muted-foreground">Stay active and check off your goals.</Card.Description>
	</Card.Header>
	<Card.Content class="space-y-4">
		{#each workouts as workout (workout.id)}
			<div class="flex items-center justify-between p-3 rounded-xl transition-colors {workout.completed ? 'bg-background/40' : 'bg-card shadow-sm'}">
				<div class="flex items-center space-x-3">
					<input 
						type="checkbox" 
						id="workout-{workout.id}" 
						checked={workout.completed}
						onchange={() => onToggle(workout.id)}
						class="w-5 h-5 rounded-md border-primary text-primary focus:ring-primary accent-primary"
					/>
					<label 
						for="workout-{workout.id}" 
						class="text-sm font-medium leading-none cursor-pointer transition-all {workout.completed ? 'text-muted-foreground line-through' : 'text-foreground'}"
					>
						{workout.text}
					</label>
				</div>
				<button 
					class="text-muted-foreground hover:text-primary transition-colors p-1"
					onclick={() => openInfo(workout.text)}
					title="How to do properly"
				>
					<Info class="h-4 w-4" />
				</button>
			</div>
		{/each}
	</Card.Content>
</Card.Root>
