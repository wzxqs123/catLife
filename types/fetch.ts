type ResponseMsg = string | null | undefined;

export interface Result<T = undefined> {
	code: number;
	data: T;
	msg: ResponseMsg;
}
export interface Results<T = undefined> {
	code: number;
	roles: T;
	msg: ResponseMsg;
}

export type ListResult<T> = Result<T[]>;
export interface PageResult<T> {
	code: number;
	rows: T[];
	total: number;
	msg: ResponseMsg;
}

export interface Authentication {
	username: string;
	password: string;
}

export interface Page {
	pageNum: number;
	pageSize: number;
	'sort:DESC'?: string;
	'sort:ASC'?: string;
}

export type PageQuery<T> = Page & T;
