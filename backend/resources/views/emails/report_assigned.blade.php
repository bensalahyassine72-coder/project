<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
</head>
<body>

<h2>Hello {{ $report->assignedTo?->name ?? $report->chef?->name }},</h2>

<p>A new report has been assigned to you.</p>

<p>
<strong>Title:</strong> {{ $report->title }}
</p>

<p>
<strong>Category:</strong> {{ $report->category }}
</p>

<p>
<strong>Priority:</strong> {{ $report->priority }}
</p>

<p>
<strong>Description:</strong>
</p>

<p>
{{ $report->description }}
</p>

<p>Please log in to the Help Desk system to view the report.</p>

<p>Thank you.</p>

</body>
</html>