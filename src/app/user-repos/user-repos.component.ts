import { Component, OnInit } from '@angular/core';
import { CommonModule, SlicePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { GithubApiService } from '../core/github-api.service';
import { Repository } from '../models/repository.model';

@Component({
	selector: 'app-user-repos',
	standalone: true,
	imports: [CommonModule, SlicePipe, FormsModule],
	templateUrl: './user-repos.component.html',
	styleUrls: ['./user-repos.component.css'],
})
export class UserReposComponent implements OnInit {
	repositories: Repository[] = [];
	username = '';
	loading = false;
	error: string | null = null;

	constructor(private githubService: GithubApiService) {}

	ngOnInit(): void {
		this.fetchRepositories();
	}

	fetchRepositories(): void {
		if (!this.username) {
			this.error = 'Enter username to search for repositories.';
			return;
		}

		this.loading = true;
		this.error = null;
		this.githubService.getUserRepositories(this.username).subscribe({
			next: (data) => {
				this.repositories = data;
				this.loading = false;
			},
			error: (err) => {
				this.error = 'Failed to load repositories. Please check given username.';
				this.loading = false;
				console.error(err);
			},
		});
	}
}
