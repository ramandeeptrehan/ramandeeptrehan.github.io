---
layout: default
title: Internet Protocols
permalink: /cs/internet-protocols/
topic_subject: cs
---

<div class="post-wrap" markdown="1">
<article markdown="1">

## Internet Protocols

How do two computers communicate over a network?

- **IP** gets packets to their destination on a best-effort basis.
- **TCP** makes communication reliable and ordered.
- **UDP** sends independent datagrams without built-in delivery or ordering guarantees.
- **HTTP** defines how applications exchange requests and responses.

## TCP

### Why do we need it?

Imagine sending 300 bytes over the internet. Some bytes may get lost, arrive twice, or arrive out of order. IP alone doesn't solve these problems.

TCP gives applications a reliable, ordered, bidirectional byte stream over an unreliable network.

### How does it work?

**1. Establish a connection**

Both endpoints agree on their initial sequence numbers through a three-way handshake.

```text
Client                Server
   | ------ SYN -------> |
   | <--- SYN + ACK ---- |
   | ------ ACK -------> |
```

**2. Make delivery reliable**

Number the bytes. Suppose we send bytes 1–100, 101–200 and 201–300. If the middle segment is lost, the receiver's cumulative ACK remains 101 (the next expected byte). The sender detects the loss and retransmits. TCP reassembles the stream in order and suppresses duplicates.

**3. Send efficiently without overwhelming anyone**

Waiting for an ACK after every segment wastes time. A sliding window allows multiple bytes to be in flight.

- **Flow control:** How much can the receiver handle?
- **Congestion control:** How much can the network handle?

TCP limits outstanding data based on both.

### What is the trade-off?

Reliability comes at a cost. Missing bytes can delay delivery of subsequent bytes (head-of-line blocking). TCP also does not preserve application message boundaries or guarantee that the receiving application has processed the data.

**The central idea:** build reliable communication on top of an unreliable network using sequence numbers, acknowledgments, retransmissions and feedback.

[Reference: RFC 9293 — TCP](https://www.rfc-editor.org/rfc/rfc9293)

</article>
</div>
