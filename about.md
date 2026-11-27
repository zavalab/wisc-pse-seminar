---
title: About
description: About the Wisc-PSE Seminar Series, its format and organizers.
---

<section class="page-head">
  <div class="wrap">
    <h1>{{ site.title }}</h1>
  </div>
</section>

<div class="wrap about-grid" markdown="1">
<div class="prose" markdown="1">

## Purpose

The Wisc-PSE Seminar Series brings together the process systems engineering community at UW–Madison to share research and start new collaborations. Speakers include faculty, postdocs and graduate students from UW–Madison, other universities and industry.

## Format

Every other Friday, 12:00–1:00 pm CT, in a CBE classroom and on Zoom: a 45-minute talk followed by 15 minutes of questions.

## Attending

Seminars are open to the public. [Join the mailing list]({{ site.mailing_list_url }}) to receive announcements with Zoom links.

</div>

<aside class="people">
  <h2>Faculty</h2>
  <ul class="people-list">
    {%- for p in site.data.people.faculty %}
    <li><span class="person-name">{% if p.url != "" %}<a href="{{ p.url }}">{{ p.name }}</a>{% else %}{{ p.name }}{% endif %}</span>{% if p.group != "" %}<span class="muted">{{ p.group }}</span>{% endif %}</li>
    {%- endfor %}
  </ul>
  <h2>Organizers</h2>
  <ul class="people-list">
    {%- for p in site.data.people.organizers %}
    <li><span class="person-name">{% if p.url != "" %}<a href="{{ p.url }}">{{ p.name }}</a>{% else %}{{ p.name }}{% endif %}</span>{% if p.group != "" %}<span class="muted">{{ p.group }}</span>{% endif %}</li>
    {%- endfor %}
  </ul>
  <h2>Contact</h2>
  <p class="mono-small">{{ site.contact_email }}</p>
</aside>
</div>
