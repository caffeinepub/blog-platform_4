import Time "mo:core/Time";
import Int "mo:core/Int";
import Array "mo:core/Array";
import Map "mo:core/Map";
import Order "mo:core/Order";
import Runtime "mo:core/Runtime";

actor {
  type PostId = Nat;

  type Post = {
    id : PostId;
    title : Text;
    content : Text;
    author : Text;
    timestamp : Time.Time;
    tags : [Text];
  };

  module Post {
    public func compareByTimestamp(post1 : Post, post2 : Post) : Order.Order {
      Int.compare(post2.timestamp, post1.timestamp);
    };
  };

  let posts = Map.empty<PostId, Post>();
  var nextPostId = 0;

  public shared ({ caller }) func createPost(title : Text, content : Text, author : Text, tags : [Text]) : async PostId {
    let postId = nextPostId;
    let newPost : Post = {
      id = postId;
      title;
      content;
      author;
      timestamp = Time.now();
      tags;
    };
    posts.add(postId, newPost);
    nextPostId += 1;
    postId;
  };

  public query ({ caller }) func getPost(postId : PostId) : async Post {
    switch (posts.get(postId)) {
      case (?post) {
        post;
      };
      case (null) {
        Runtime.trap("Post not found");
      };
    };
  };

  public query ({ caller }) func getAllPosts() : async [Post] {
    posts.values().toArray().sort(Post.compareByTimestamp);
  };

  public shared ({ caller }) func updatePost(postId : PostId, title : Text, content : Text, author : Text, tags : [Text]) : async () {
    switch (posts.get(postId)) {
      case (?existingPost) {
        let updatedPost : Post = {
          id = postId;
          title;
          content;
          author;
          timestamp = Time.now();
          tags;
        };
        posts.add(postId, updatedPost);
      };
      case (null) {
        Runtime.trap("Post not found");
      };
    };
  };

  public shared ({ caller }) func deletePost(postId : PostId) : async () {
    if (posts.containsKey(postId)) {
      posts.remove(postId);
    } else {
      Runtime.trap("Post not found");
    };
  };
};
