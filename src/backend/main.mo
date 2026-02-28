import Nat "mo:core/Nat";
import Iter "mo:core/Iter";
import Array "mo:core/Array";
import Time "mo:core/Time";
import Map "mo:core/Map";
import Runtime "mo:core/Runtime";

actor {
  type InquiryId = Nat;

  type Inquiry = {
    id : InquiryId;
    name : Text;
    email : Text;
    phone : Text;
    eventType : Text;
    preferredDate : Text;
    message : Text;
    timestamp : Time.Time;
  };

  let inquiries = Map.empty<InquiryId, Inquiry>();
  var nextId = 1;

  public shared ({ caller }) func submitInquiry(
    name : Text,
    email : Text,
    phone : Text,
    eventType : Text,
    preferredDate : Text,
    message : Text,
  ) : async InquiryId {
    if (name == "" or email == "" or phone == "" or eventType == "" or preferredDate == "" or message == "") {
      Runtime.trap("All fields are required. ");
    };

    let inquiry : Inquiry = {
      id = nextId;
      name;
      email;
      phone;
      eventType;
      preferredDate;
      message;
      timestamp = Time.now();
    };

    inquiries.add(nextId, inquiry);
    nextId += 1;
    inquiry.id;
  };

  public query ({ caller }) func getInquiries() : async [Inquiry] {
    inquiries.values().toArray();
  };

  public query ({ caller }) func getInquiryCount() : async Nat {
    inquiries.size();
  };
};
