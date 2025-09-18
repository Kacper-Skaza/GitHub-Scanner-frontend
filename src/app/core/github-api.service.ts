import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { Repository } from '../models/repository.model';

@Injectable({
	providedIn: 'root',
})
export class GithubApiService {
	private apiUrl = 'http://localhost:8080/api/users';

	constructor(private http: HttpClient) {}

	getUserRepositories(username: string): Observable<Repository[]> {
		return this.http.get<Repository[]>(`${this.apiUrl}/${username}/repos`).pipe(
			catchError((error) => {
				console.error('API Error:', error);
				return throwError(
					() => new Error('Something went wrong fetching data from the API.')
				);
			})
		);
	}
}
