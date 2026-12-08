---
layout: default
title: Internet Protocols
permalink: /cs/internet-protocols/
topic_subject: cs
---

<div class="post-wrap" markdown="1">
<article markdown="1">

# Internet Protocols

How do two computers, separated by thousands of miles, communicate reliably? Let's start with the problem rather than the protocols.

## 1. What is a protocol?

A protocol is an agreement between communicating systems: what information to send, how to represent it, and what to do when it arrives (or doesn't).

Suppose an application on machine A wants to send "HELLO" to an application on machine B. We need to answer a few questions.

- How do we get the bytes to the other machine?
- How do we identify the right application on that machine?
- What if some bytes never arrive, arrive twice, or arrive out of order?
- What if the receiver or the network cannot keep up?

Different layers solve different parts of this problem.

| Layer | Responsibility | Examples |
| --- | --- | --- |
| Application | Meaning of the data | HTTP, DNS |
| Transport | Process-to-process communication | TCP, UDP |
| Internet | Addressing and forwarding packets | IP |
| Link | Delivery over a local network link | Ethernet, Wi-Fi |

IP gives us best-effort delivery of packets across networks. It does not promise that a packet will arrive, arrive only once, or arrive in order. TCP builds a stronger abstraction on top of IP.

## 2. TCP — Transmission Control Protocol

Imagine we are designing TCP ourselves. Our goal is to give applications a reliable, ordered, bidirectional stream of bytes over a network that is inherently unreliable.

### Problem 1: How do we identify a conversation?

An IP address gets us to a host (or network endpoint), but a host may be running thousands of applications. Ports let the transport layer distinguish endpoints.

A TCP connection is identified by four values: source IP, source port, destination IP and destination port. TCP maintains connection state at both endpoints; it does not reserve a physical path through the network.

### Problem 2: How do both endpoints agree on where to begin?

Before exchanging application data, each endpoint needs to communicate its initial sequence number and acknowledge the other's. This is the three-way handshake.

```text
Client                          Server
  | ---- SYN, seq=100 ---------> |
  | <- SYN+ACK, seq=500, ack=101 |
  | ---- ACK, ack=501 ---------> |
  |                             |
  |       Data can flow         |
```

SYN consumes one sequence number. The third message lets the server know that the client received its initial sequence number. This helps distinguish new connections from stale traffic. The ordinary handshake costs roughly one round-trip time before the initiating endpoint can send normal application data.

### Problem 3: What if data arrives out of order?

Number the bytes. Instead of numbering packets, TCP assigns sequence numbers to positions in a byte stream.

Suppose the first data byte has sequence number 101, and we send 300 bytes in three segments.

| Segment | Byte sequence numbers |
| --- | --- |
| A | 101–200 |
| B | 201–300 |
| C | 301–400 |

If A and C arrive but B does not, the receiver can retain C in its receive buffer. It cannot deliver C as part of the ordered stream until B arrives.

The receiver's cumulative acknowledgment remains **ACK 201**: the next byte it expects. When B arrives, it can acknowledge 401. With selective acknowledgments (SACK), it can also report that C has already arrived.

### Problem 4: What if data is lost or corrupted?

The sender keeps track of unacknowledged bytes. A retransmission timeout or loss-detection signals (such as duplicate acknowledgments) can trigger retransmission. The receiver uses sequence numbers to recognize duplicate bytes.

A checksum helps detect corruption in a TCP segment. A corrupted segment is discarded; recovery proceeds through retransmission.

Notice the distinction: an ACK means the receiving TCP stack has accepted the acknowledged bytes, not that the receiving application has processed them or committed them to durable storage.

### Problem 5: What if waiting for every ACK is too slow?

Suppose our round-trip time is 100 ms and we send 1,000 bytes at a time, waiting for an ACK before sending more. Our throughput would be roughly 10,000 bytes/second, even if the network could carry much more.

The solution is a **sliding window**: allow multiple bytes to be in flight before receiving acknowledgments. As acknowledgments arrive, the window advances.

To fill a 100 Mbps path with a 100 ms RTT, we would need roughly 1.25 MB of data in flight (bandwidth multiplied by RTT). This is the bandwidth-delay product.

### Problem 6: What if the receiver is slow?

The receiving application might consume data slower than the sender produces it. Its receive buffer is finite.

TCP implements **flow control**. The receiver advertises its available receive window (rwnd). If the window becomes zero, the sender ordinarily stops sending new data until the window opens; TCP can probe to discover when that happens.

### Problem 7: What if the network is slow?

Even if the receiver has plenty of memory, intermediate routers and links have finite capacity. Sending too much can fill queues, cause packet loss, and increase latency for everyone.

TCP implements **congestion control**. The sender maintains a congestion window (cwnd), adjusting how much data it allows in flight based on feedback from the network. Classic algorithms increase the window cautiously or rapidly depending on the phase, and reduce it when congestion is detected. Different algorithms make different choices.

In simplified terms, the amount of outstanding data allowed is bounded by the smaller of rwnd and cwnd.

Flow control protects the receiver. Congestion control protects the network.

### Problem 8: How do we close a connection?

Each direction can be closed independently. A FIN says that an endpoint has no more bytes to send; the peer acknowledges it. A typical graceful close exchanges a FIN and ACK in each direction. The endpoint performing the active close normally enters TIME_WAIT to handle delayed segments and possible retransmission of the final FIN. An RST aborts a connection instead.

## 3. What does an application actually get?

TCP provides a byte stream, not a message stream. If an application writes "HELLO" and then "WORLD", the receiver might read "HELLOWORLD" at once or read smaller pieces. The application protocol must define message boundaries.

TCP does not promise bounded latency, eventual delivery through a permanently broken network, encryption, or exactly-once application execution. TLS can supply confidentiality and authentication; application-level acknowledgments and idempotency address different problems.

This is also why TCP can suffer from head-of-line blocking: later bytes cannot be delivered to the application while an earlier gap remains.

## 4. The bigger picture

For an HTTP/1.1 or HTTP/2 request over HTTPS, the application uses HTTP, TLS protects the communication, TCP provides the ordered stream, and IP forwards packets. HTTP/3 instead uses QUIC over UDP.

The interesting thing about TCP is that none of its mechanisms are arbitrary. Sequence numbers, acknowledgments, retransmissions, windows and connection state emerge naturally once we try to build reliable communication over an unreliable network.

## References

- [RFC 9293 — Transmission Control Protocol](https://www.rfc-editor.org/rfc/rfc9293)
- [RFC 5681 — TCP Congestion Control](https://www.rfc-editor.org/rfc/rfc5681)
- [RFC 2018 — TCP Selective Acknowledgment Options](https://www.rfc-editor.org/rfc/rfc2018)

[← Math & CS](/math-cs/)

</article>
</div>
