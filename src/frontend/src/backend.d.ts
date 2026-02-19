import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export type Time = bigint;
export interface Post {
    id: PostId;
    title: string;
    content: string;
    tags: Array<string>;
    author: string;
    timestamp: Time;
}
export type PostId = bigint;
export interface backendInterface {
    createPost(title: string, content: string, author: string, tags: Array<string>): Promise<PostId>;
    deletePost(postId: PostId): Promise<void>;
    getAllPosts(): Promise<Array<Post>>;
    getPost(postId: PostId): Promise<Post>;
    updatePost(postId: PostId, title: string, content: string, author: string, tags: Array<string>): Promise<void>;
}
