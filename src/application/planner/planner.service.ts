import { ForbiddenException, Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { CreatePlanDto } from './dto/create-plan.dto';
import { GeneratePlanDto } from './dto/generate-plan.dto';
import { PlanEntity, type PlanDocument } from '../../infrastructure/persistence/mongoose/schemas/plan.schema';
import { History, type HistoryDocument } from '../../infrastructure/persistence/mongoose/schemas/history.schema';
import type { RequestUser } from '../../infrastructure/auth/request-user.type';

@Injectable()
export class PlannerService {
  constructor(
    @InjectModel(PlanEntity.name)
    private readonly planModel: Model<PlanDocument>,
    @InjectModel(History.name)
    private readonly historyModel: Model<HistoryDocument>,
  ) {}

  private assertStudentOwnership(requestUser: RequestUser, studentId: string) {
    if (requestUser.role === 'student' && requestUser.id !== studentId) {
      throw new ForbiddenException('Students can only access their own data');
    }
  }

  async createPlan(payload: CreatePlanDto) {
    return this.planModel.create({
      studentId: new Types.ObjectId(payload.studentId),
      historyId: new Types.ObjectId(payload.historyId),
      steps: payload.steps ?? [],
      source: 'manual',
    });
  }

  async generatePlan(payload: GeneratePlanDto) {
    const history = await this.historyModel.findById(payload.historyId).populate('sceneIds').exec();

    const sceneSteps = (history?.sceneIds || []).map((scene: any) => scene.title || scene._id.toString());
    const fallbackStep = history?.name ? [`intro-${history.name}`] : ['intro'];
    const steps = sceneSteps.length > 0 ? sceneSteps : fallbackStep;

    const plans = await Promise.all(
      payload.studentIds.map((studentId) =>
        this.planModel.create({
          studentId: new Types.ObjectId(studentId),
          historyId: new Types.ObjectId(payload.historyId),
          steps,
          source: 'auto',
        }),
      ),
    );

    return {
      message: 'Plans generated',
      data: plans,
      isPlanner: true,
    };
  }

  async findStudentsPlanned() {
    return this.planModel
      .find()
      .sort({ createdAt: -1 })
      .populate('studentId', 'fullName email role')
      .populate('historyId', 'name competence')
      .exec();
  }

  async findStudentPlan(studentId: string) {
    return this.planModel
      .find({ studentId: new Types.ObjectId(studentId) })
      .sort({ createdAt: -1 })
      .populate('historyId', 'name competence')
      .exec();
  }

  async findStudentPlanForUser(studentId: string, requestUser: RequestUser) {
    this.assertStudentOwnership(requestUser, studentId);
    return this.findStudentPlan(studentId);
  }
}
