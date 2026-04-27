<script lang="ts">
	import * as Card from "$lib/components/ui/card";

	let { activities } = $props<{ 
		activities: { id: number, text: string, completed: boolean }[] 
	}>();

	function toggleActivity(id: number) {
		const activity = activities.find(a => a.id === id);
		if (activity) {
			activity.completed = !activity.completed;
		}
	}
</script>

<Card.Root class="w-full bg-secondary/10 border-2 border-secondary/20 shadow-sm">
	<Card.Header>
		<Card.Title class="text-xl font-semibold text-foreground">Focused Daily Log</Card.Title>
		<Card.Description class="text-muted-foreground">Check off your planned activities for today.</Card.Description>
	</Card.Header>
	<Card.Content class="space-y-4">
		{#each activities as activity (activity.id)}
			<div class="flex items-center space-x-3 p-3 rounded-xl transition-colors {activity.completed ? 'bg-background/40' : 'bg-card shadow-sm'}">
				<input 
					type="checkbox" 
					id="activity-{activity.id}" 
					checked={activity.completed}
					onchange={() => toggleActivity(activity.id)}
					class="w-5 h-5 rounded-md border-primary text-primary focus:ring-primary accent-primary"
				/>
				<label 
					for="activity-{activity.id}" 
					class="text-sm font-medium leading-none cursor-pointer transition-all {activity.completed ? 'text-muted-foreground line-through' : 'text-foreground'}"
				>
					{activity.text}
				</label>
			</div>
		{/each}
	</Card.Content>
</Card.Root>
