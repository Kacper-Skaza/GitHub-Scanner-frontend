import { bootstrapApplication } from '@angular/platform-browser';
import { provideHttpClient } from '@angular/common/http';
import { AppComponent } from './app/app.component';
import { GithubApiService } from './app/core/github-api.service';

bootstrapApplication(AppComponent, {
	providers: [provideHttpClient(), GithubApiService],
}).catch((err) => console.error(err));
