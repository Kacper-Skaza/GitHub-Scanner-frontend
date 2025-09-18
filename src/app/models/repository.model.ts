import { Branch } from './branch.model';

export interface Repository {
	repositoryName: string;
	ownerLogin: string;
	branches: Branch[];
}
