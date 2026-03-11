from django.contrib.auth.models import AbstractUser
from django.db import models

class User(AbstractUser):
    RISK_CHOICES = (('C', 'Conservador'), ('M', 'Moderado'), ('A', 'Agresivo'))
    KNOWLEDGE_CHOICES = (('B', 'Principiante'), ('I', 'Intermedio'), ('A', 'Avanzado'))
    
    risk_profile = models.CharField(max_length=1, choices=RISK_CHOICES, null=True, blank=True)
    knowledge_level = models.CharField(max_length=1, choices=KNOWLEDGE_CHOICES, null=True, blank=True)
    plan = models.CharField(max_length=10, default='Free')
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.username
