---
title: About
description: About the Wisc-PSE Seminar Series, its format and organizers.
---

<section class="page-head">
  <div class="wrap">
    <p class="eyebrow">About</p>
    <h1>{{ site.title }}</h1>
  </div>
</section>

<div class="wrap about-grid" markdown="1">
<div class="prose" markdown="1">

## Purpose

The Wisc-PSE Seminar Series brings together the process systems engineering (PSE) community at the University of Wisconsin–Madison. Its aim is to share current research across groups, connect PSE with related fields, and encourage new collaborations within and beyond the university.

Speakers include faculty, postdoctoral researchers and graduate students from UW–Madison, as well as invited researchers from other universities and industry. Topics span the breadth of PSE, including optimization, process control, machine learning, data science, and the modeling and design of chemical and biological systems.

## Format

Seminars are held every other Friday, 12:00–1:00 pm CT, in a CBE classroom and on Zoom.

| Part | Time |
|---|---|
| Presentation | 45 min |
| Questions and discussion | 15 min |
{: .format-table}

## Attending

Seminars are open to all. Attend in person or join on Zoom; the link is listed on each talk page. To receive announcements with abstracts before each seminar, [join the mailing list]({{ site.mailing_list_url }}).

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
