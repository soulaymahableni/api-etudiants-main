import 'package:flutter/material.dart';
import 'package:http/http.dart' as http;
import 'dart:convert';

// ===== MODÈLES =====
class Etudiant {
  final int id;
  final String cin;
  final String nom;
  final String dateNaissance;
  final int? departementId;

  Etudiant({
    required this.id,
    required this.cin,
    required this.nom,
    required this.dateNaissance,
    this.departementId,
  });

  factory Etudiant.fromJson(Map<String, dynamic> json) {
    return Etudiant(
      id: json['id'],
      cin: json['cin'],
      nom: json['nom'],
      dateNaissance: json['dateNaissance'].toString(),
      departementId: json['departementId'],
    );
  }
}

class Departement {
  final int id;
  final String nom;

  Departement({
    required this.id,
    required this.nom,
  });

  factory Departement.fromJson(Map<String, dynamic> json) {
    return Departement(
      id: json['id'],
      nom: json['nom'],
    );
  }
}

// ===== APP =====
void main() {
  runApp(const MyApp());
}

class MyApp extends StatelessWidget {
  const MyApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'Gestion Étudiants',
      theme: ThemeData(primarySwatch: Colors.blue),
      home: const EtudiantPage(),
    );
  }
}

class EtudiantPage extends StatefulWidget {
  const EtudiantPage({super.key});

  @override
  State<EtudiantPage> createState() => _EtudiantPageState();
}

class _EtudiantPageState extends State<EtudiantPage> {
  List<Etudiant> etudiants = [];
  List<Departement> departements = [];
  Departement? selectedDepartement;
  bool loading = true;
  bool loadingDepartements = true;

  final String baseUrl = 'http://localhost:8080/api'; // API Gateway URL

  @override
  void initState() {
    super.initState();
    fetchDepartements();
    fetchEtudiants();
  }

  Future<void> fetchDepartements() async {
    try {
      final response = await http.get(
        Uri.parse('$baseUrl/departements'),
      );

      if (response.statusCode == 200) {
        final List data = jsonDecode(response.body);
        setState(() {
          departements = data.map((e) => Departement.fromJson(e)).toList();
          loadingDepartements = false;
        });
      }
    } catch (e) {
      setState(() {
        loadingDepartements = false;
      });
    }
  }

  Future<void> fetchEtudiants({int? departementId}) async {
    setState(() {
      loading = true;
    });

    String url = '$baseUrl/etudiants';
    if (departementId != null) {
      url = '$baseUrl/etudiants/departement/$departementId';
    }

    try {
      final response = await http.get(Uri.parse(url));

      if (response.statusCode == 200) {
        final List data = jsonDecode(response.body);
        setState(() {
          etudiants = data.map((e) => Etudiant.fromJson(e)).toList();
          loading = false;
        });
      }
    } catch (e) {
      setState(() {
        loading = false;
      });
    }
  }

  void onDepartementChanged(Departement? departement) {
    setState(() {
      selectedDepartement = departement;
    });
    fetchEtudiants(departementId: departement?.id);
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(
        title: const Text('Liste des Étudiants'),
        backgroundColor: Colors.blue.shade700,
      ),
      body: Column(
        children: [
          // Department Filter Section
          Container(
            padding: const EdgeInsets.all(16.0),
            color: Colors.grey.shade100,
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                const Text(
                  'Filtrer par département:',
                  style: TextStyle(
                    fontSize: 16,
                    fontWeight: FontWeight.bold,
                  ),
                ),
                const SizedBox(height: 8),
                loadingDepartements
                    ? const CircularProgressIndicator()
                    : DropdownButtonFormField<Departement>(
                        value: selectedDepartement,
                        decoration: const InputDecoration(
                          border: OutlineInputBorder(),
                          hintText: 'Sélectionner un département',
                        ),
                        items: [
                          const DropdownMenuItem(
                            value: null,
                            child: Text('Tous les départements'),
                          ),
                          ...departements.map((dept) {
                            return DropdownMenuItem(
                              value: dept,
                              child: Text(dept.nom),
                            );
                          }),
                        ],
                        onChanged: onDepartementChanged,
                      ),
              ],
            ),
          ),
          
          // Students List Section
          Expanded(
            child: loading
                ? const Center(child: CircularProgressIndicator())
                : etudiants.isEmpty
                    ? const Center(
                        child: Text(
                          'Aucun étudiant trouvé',
                          style: TextStyle(fontSize: 16, color: Colors.grey),
                        ),
                      )
                    : ListView.builder(
                        itemCount: etudiants.length,
                        itemBuilder: (context, index) {
                          final e = etudiants[index];
                          return Card(
                            margin: const EdgeInsets.symmetric(
                                horizontal: 8, vertical: 4),
                            elevation: 2,
                            child: ListTile(
                              leading: CircleAvatar(
                                backgroundColor: Colors.blue.shade100,
                                child: Icon(
                                  Icons.person,
                                  color: Colors.blue.shade700,
                                ),
                              ),
                              title: Text(
                                e.nom,
                                style: const TextStyle(
                                  fontWeight: FontWeight.bold,
                                ),
                              ),
                              subtitle: Column(
                                crossAxisAlignment: CrossAxisAlignment.start,
                                children: [
                                  Text('CIN: ${e.cin}'),
                                  Text('Né le: ${e.dateNaissance}'),
                                  if (e.departementId != null)
                                    Text(
                                      'ID Département: ${e.departementId}',
                                      style: TextStyle(
                                        color: Colors.blue.shade600,
                                        fontWeight: FontWeight.w500,
                                      ),
                                    ),
                                ],
                              ),
                              isThreeLine: true,
                              trailing: const Icon(Icons.arrow_forward_ios),
                            ),
                          );
                        },
                      ),
          ),
        ],
      ),
      floatingActionButton: FloatingActionButton(
        onPressed: () {
          // Refresh data
          fetchDepartements();
          fetchEtudiants(departementId: selectedDepartement?.id);
        },
        backgroundColor: Colors.blue.shade700,
        child: const Icon(Icons.refresh),
      ),
    );
  }
}